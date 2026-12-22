import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "apruebaya_admin_session";

function getAdminSecret(): string {
  return process.env.ADMIN_PASSWORD || "apruebaya-admin-2026";
}

function getSigningKey(): string {
  return process.env.ADMIN_SESSION_SECRET || `${getAdminSecret()}_hmac_salt_v1`;
}

export function verifyPassword(input: string): boolean {
  const expected = getAdminSecret();
  const a = Buffer.from(input, "utf-8");
  const b = Buffer.from(expected, "utf-8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string {
  const issuedAt = String(Date.now());
  const sig = crypto
    .createHmac("sha256", getSigningKey())
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [issuedAt, sig] = parts;
  if (!issuedAt || !sig) return false;

  // Expire sessions after 7 days
  const ageMs = Date.now() - Number(issuedAt);
  if (Number.isNaN(ageMs) || ageMs < 0 || ageMs > 7 * 24 * 60 * 60 * 1000) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", getSigningKey())
    .update(issuedAt)
    .digest("hex");

  const a = Buffer.from(sig, "utf-8");
  const b = Buffer.from(expectedSig, "utf-8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
