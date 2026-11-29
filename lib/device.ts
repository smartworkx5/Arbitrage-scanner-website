// ---------------------------------------------------------------------------
// One device = one account (server-side device binding).
//
// How it works:
// - The server issues a random device id via /api/device-id and signs it
//   with an HMAC. The browser/app stores that signed token in
//   localStorage + the `cs_device_id` cookie (path=/).
// - On every gated request the server verifies the signature, then looks
//   the raw id up in `device_bindings`. The FIRST email ever seen on a
//   device wins: a second email on the same device is blocked with
//   `device_already_registered` and shown the masked first email, and no
//   user row is created for the blocked email.
// - The reverse is intentionally NOT enforced: one email may still sign
//   in from several devices. Only one account per device is blocked.
// - Lifetime admins are exempt (and never create a binding), so an admin
//   testing from a device cannot poison that device for a real user, and
//   an admin can always reach /admin to unbind a device.
// - If no database is configured the check is skipped (the binding cannot
//   be enforced without a database). A missing/invalid/unsigned device
//   token fails closed with `device_required`; the client obtains a
//   signed token from /api/device-id and retries. Legacy unsigned ids
//   are migrated only by /api/device-id, and only when a binding already
//   exists for that id, so an attacker cannot sign an arbitrary fresh id.
//   On the website the token is fetched on /signin before Google
//   sign-in, so a normal login carries a signed device token.
// ---------------------------------------------------------------------------

import { createHmac, timingSafeEqual } from "crypto";
import {
  bindDevice,
  getDeviceBinding,
  isDbConfigured,
  touchDeviceBinding,
} from "@/lib/db";
import { isLifetimeAdmin } from "@/lib/admin";

export const DEVICE_COOKIE = "cs_device_id";
export const DEVICE_STORAGE_KEY = "cs_device_id";

export function isValidDeviceId(value: string | null | undefined): value is string {
  return Boolean(value) && /^[A-Za-z0-9_-]{8,128}$/.test(value as string);
}

// Device tokens are HMAC-signed server-side so a client cannot forge
// another device's id or choose a fresh id to escape an existing binding.
// The gate accepts signed tokens only. Legacy unsigned ids are handled
// solely by /api/device-id's migration path (see that route).
function deviceSecret(): string {
  return process.env.DEVICE_ID_SECRET ?? process.env.NEXTAUTH_SECRET ?? "";
}

export function signDeviceId(deviceId: string): string {
  const secret = deviceSecret();
  if (!secret) return deviceId;
  const sig = createHmac("sha256", secret).update(deviceId).digest("base64url");
  return `${deviceId}.${sig}`;
}

/** Returns the raw device id only for a valid HMAC-signed token. */
export function parseSignedDeviceToken(
  value: string | null | undefined
): string | null {
  if (!value) return null;
  const dot = value.lastIndexOf(".");
  if (dot <= 0) return null;
  const id = value.slice(0, dot);
  const sig = value.slice(dot + 1);
  const secret = deviceSecret();
  if (!secret || !isValidDeviceId(id)) return null;
  const expected = createHmac("sha256", secret).update(id).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b) ? id : null;
}

/** Returns a legacy unsigned id (migration input only, never a gate pass). */
export function parseLegacyDeviceId(
  value: string | null | undefined
): string | null {
  if (!value || value.includes(".")) return null;
  return isValidDeviceId(value) ? value : null;
}

/** Gate parser: signed tokens only. */
export function parseDeviceToken(value: string | null | undefined): string | null {
  return parseSignedDeviceToken(value);
}

/** Show only enough of an email to recognise it: ta***@gmail.com */
export function maskEmail(email: string): string {
  const at = email.indexOf("@");
  if (at <= 0) return "***";
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return `${local.slice(0, 2)}***@${domain}`;
}

export type DeviceAccess =
  | { allowed: true; bound: boolean; skipped?: boolean }
  | {
      allowed: false;
      reason: "device_already_registered";
      registeredEmail: string;
      registeredEmailMasked: string;
    }
  | {
      allowed: false;
      reason: "device_required";
      registeredEmail: "";
      registeredEmailMasked: "";
    };

export async function resolveDeviceAccess(
  deviceId: string | null | undefined,
  email: string,
  userAgent: string | null = null
): Promise<DeviceAccess> {
  // Admins are exempt and never create bindings (see header comment).
  if (isLifetimeAdmin(email)) {
    return { allowed: true, bound: false, skipped: true };
  }
  if (!isDbConfigured()) {
    return { allowed: true, bound: false, skipped: true };
  }
  const rawDeviceId = parseDeviceToken(deviceId);
  if (!rawDeviceId) {
    // No valid signed device token: do not create/allow an account gate
    // pass. The client obtains one via /api/device-id and retries.
    return {
      allowed: false,
      reason: "device_required",
      registeredEmail: "",
      registeredEmailMasked: "",
    };
  }
  try {
    const binding = await getDeviceBinding(rawDeviceId);
    if (!binding) {
      await bindDevice(rawDeviceId, email, userAgent);
      return { allowed: true, bound: true };
    }
    if (binding.email.toLowerCase() === email.toLowerCase()) {
      await touchDeviceBinding(rawDeviceId);
      return { allowed: true, bound: true };
    }
    return {
      allowed: false,
      reason: "device_already_registered",
      registeredEmail: binding.email,
      registeredEmailMasked: maskEmail(binding.email),
    };
  } catch (err) {
    // Fail open, matching the existing access policy: a DB outage must
    // not lock every legitimate user out of the scanner.
    console.error("[device] binding check failed, failing open:", err);
    return { allowed: true, bound: false, skipped: true };
  }
}
