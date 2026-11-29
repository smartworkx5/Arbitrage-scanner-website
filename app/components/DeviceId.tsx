"use client";

import { useEffect } from "react";

// Keep in sync with DEVICE_COOKIE / DEVICE_STORAGE_KEY in lib/device.ts.
// (Not imported from there: that module pulls in the server database
// client, which must never be bundled into a client component.)
const DEVICE_COOKIE = "cs_device_id";
const DEVICE_STORAGE_KEY = "cs_device_id";

/**
 * One device = one account: obtain the server-signed device token from
 * /api/device-id and keep it in BOTH localStorage and a path=/ cookie.
 * The client never mints an id itself — unsigned ids are rejected by the
 * gate. A token surviving in only one store is restored to the other
 * before the fetch, so /api/device-id can migrate/refresh it. Runs on
 * every Next.js page via the root layout, so it is set on /signin before
 * Google sign-in redirects away.
 */
function readCookie(): string | null {
  const match = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${DEVICE_COOKIE}=`));
  return match ? decodeURIComponent(match.slice(DEVICE_COOKIE.length + 1)) : null;
}

function writeCookie(token: string): void {
  document.cookie = `${DEVICE_COOKIE}=${encodeURIComponent(
    token
  )}; path=/; max-age=315360000; SameSite=Lax`;
}

function storeToken(token: string): void {
  try {
    window.localStorage.setItem(DEVICE_STORAGE_KEY, token);
  } catch {
    // Storage unavailable (private mode) — the cookie alone still works.
  }
  writeCookie(token);
}

export async function ensureDeviceId(): Promise<string | null> {
  const fromCookie = readCookie();
  let fromStorage: string | null = null;
  try {
    fromStorage = window.localStorage.getItem(DEVICE_STORAGE_KEY);
  } catch {
    fromStorage = null;
  }
  const candidate = fromCookie || fromStorage;
  if (candidate && !fromCookie) writeCookie(candidate);

  try {
    const res = await fetch("/api/device-id", {
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!res.ok) return candidate;
    const data = (await res.json().catch(() => null)) as {
      deviceId?: unknown;
    } | null;
    const token = typeof data?.deviceId === "string" ? data.deviceId : null;
    if (token && token.length <= 256) {
      storeToken(token);
      return token;
    }
  } catch {
    // Network failure: keep any existing token; gated pages retry.
  }
  return candidate;
}

export default function DeviceId() {
  useEffect(() => {
    void ensureDeviceId();
  }, []);
  return null;
}
