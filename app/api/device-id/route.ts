import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDeviceBinding, isDbConfigured } from "@/lib/db";
import {
  DEVICE_COOKIE,
  parseLegacyDeviceId,
  parseSignedDeviceToken,
  signDeviceId,
} from "@/lib/device";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/**
 * Issues the signed device-token cookie.
 *
 * - A valid signed token keeps its raw id (cookie refreshed).
 * - A legacy unsigned id is re-signed ONLY when a device binding already
 *   exists for it, so existing bound devices migrate without losing their
 *   binding, while an arbitrary unbound id chosen by a client is never
 *   signed. If the binding lookup itself fails, the legacy id is signed
 *   to preserve availability during a DB outage (the gate also fails open
 *   on DB errors); a confirmed "no binding" always gets a fresh id.
 * - Anything else gets a fresh server-generated random id.
 */
export async function GET(req: NextRequest) {
  if (!rateLimit(`device-id:${clientIp(req)}`, 30, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests." },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  const cookieValue = req.cookies.get(DEVICE_COOKIE)?.value ?? null;
  let deviceId = parseSignedDeviceToken(cookieValue);

  if (!deviceId) {
    const legacyId = parseLegacyDeviceId(cookieValue);
    if (legacyId && isDbConfigured()) {
      try {
        const binding = await getDeviceBinding(legacyId);
        if (binding) deviceId = legacyId;
      } catch (err) {
        console.error("[device-id] legacy binding lookup failed:", err);
        deviceId = legacyId;
      }
    }
  }

  deviceId ??= randomBytes(24).toString("base64url");
  const token = signDeviceId(deviceId);
  const res = NextResponse.json(
    { deviceId: token },
    { headers: { "Cache-Control": "no-store" } }
  );
  res.cookies.set(DEVICE_COOKIE, token, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365 * 10,
    sameSite: "lax",
  });
  return res;
}
