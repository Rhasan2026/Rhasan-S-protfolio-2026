import { SignJWT, jwtVerify } from "jose";
import { getEnv } from "@/lib/env";

/**
 * Admin session tokens (JWT, HS256) carried in an httpOnly cookie.
 * Kept separate from src/lib/auth.ts (bcrypt credential checks) so the
 * Next.js proxy (src/proxy.ts) can verify tokens without pulling in
 * bcrypt or next/headers. The signing secret comes from SESSION_SECRET
 * (minimum 32 characters) via getEnv() — process.env on Node, the
 * Workers env bindings on Cloudflare — and is never hardcoded.
 */

export const SESSION_COOKIE_NAME = "rhasan-admin-session";
export const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 7 days
const ISSUER = "rhasanstudio";
const MIN_SECRET_LENGTH = 32;

export type SessionPayload = { email: string; role: "admin" };

async function getSecret(): Promise<string | undefined> {
  const secret = await getEnv("SESSION_SECRET");
  return secret && secret.length >= MIN_SECRET_LENGTH ? secret : undefined;
}

export async function hasSessionSecret(): Promise<boolean> {
  return (await getSecret()) !== undefined;
}

// WebCrypto CryptoKey (rather than a raw Uint8Array): works identically in
// Node and edge/proxy runtimes, and avoids cross-realm Uint8Array instanceof
// issues under jsdom. Cached per secret value.
let cachedKey: { secret: string; key: CryptoKey } | undefined;
async function getSigningKey(secret: string): Promise<CryptoKey> {
  if (cachedKey?.secret === secret) return cachedKey.key;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
  cachedKey = { secret, key };
  return key;
}

export async function createSessionToken(
  email: string,
  expiresAt: Date = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000),
): Promise<string> {
  const secret = await getSecret();
  if (!secret) {
    throw new Error("SESSION_SECRET is not configured (min. 32 characters).");
  }
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(await getSigningKey(secret));
}

/** Returns the session payload, or null for any invalid/expired/misconfigured case. */
export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  const secret = await getSecret();
  if (!secret) return null;
  try {
    const { payload } = await jwtVerify(token, await getSigningKey(secret), {
      algorithms: ["HS256"],
      issuer: ISSUER,
    });
    if (typeof payload.email !== "string" || payload.role !== "admin") return null;
    return { email: payload.email, role: "admin" };
  } catch {
    return null;
  }
}
