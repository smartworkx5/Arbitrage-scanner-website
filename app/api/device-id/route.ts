import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { DEVICE_COOKIE, parseDeviceToken, signDeviceId } from "@/lib/device";

export const dynamic = "force-dynamic";

/**
 * Issues (or re-signs) the device token cookie. An existing valid device
 * id keeps its value so existing bindings survive; only the signature is
 * added. A missing/invalid cookie gets a fresh random id.
 */
export async function GET(req: NextRequest) {
  const existing = parseDeviceToken(req.cookies.get(DEVICE_COOKIE)?.value ?? null);
  const deviceId = existing ?? randomBytes(24).toString("base64url");
  const token = signDeviceId(deviceId);
  const res = NextResponse.json({ deviceId: token });
  res.cookies.set(DEVICE_COOKIE, token, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365 * 10,
    sameSite: "lax",
  });
  return res;
}
