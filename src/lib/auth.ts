import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE_NAME,
  hasSessionSecret,
  verifySessionToken,
  type SessionPayload,
} from "@/lib/session";
import { getEnv } from "@/lib/env";

/**
 * Single-admin authentication backed by environment variables:
 *   ADMIN_EMAIL: the one admin login email
 *   ADMIN_PASSWORD_HASH: bcrypt hash (cost 12), generate with
 *                          `node scripts/hash-admin-password.mjs '<password>'`
 *   SESSION_SECRET: signing secret for session tokens (src/lib/session.ts)
 *
 * No public sign-up exists: this guards /admin/* (lead/trial/download
 * submissions) which has no other access control.
 */

export async function isAdminConfigured(): Promise<boolean> {
  return Boolean(
    (await getEnv("ADMIN_EMAIL")) &&
      (await getEnv("ADMIN_PASSWORD_HASH")) &&
      (await hasSessionSecret()),
  );
}

/**
 * Timing equalization: when the email doesn't match (or auth is
 * unconfigured), still run a real bcrypt compare against a dummy hash so
 * response timing can't reveal whether the email exists. Lazily created
 * once at the same cost (12) as real admin hashes.
 */
let dummyHashPromise: Promise<string> | undefined;
function getDummyHash(): Promise<string> {
  dummyHashPromise ??= bcrypt.hash(crypto.randomUUID(), 12);
  return dummyHashPromise;
}

/**
 * Verifies admin credentials. Returns a plain boolean for both wrong-email
 * and wrong-password (callers must show one generic error: no enumeration).
 */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const adminEmail = (await getEnv("ADMIN_EMAIL"))?.trim().toLowerCase();
  const adminHash = await getEnv("ADMIN_PASSWORD_HASH");
  if (!adminEmail || !adminHash || !(await hasSessionSecret())) return false;

  const emailMatches = email.trim().toLowerCase() === adminEmail;
  try {
    const ok = await bcrypt.compare(password, emailMatches ? adminHash : await getDummyHash());
    return emailMatches && ok;
  } catch {
    return false;
  }
}

/** Current admin session from the httpOnly cookie, or null. */
export async function getSession(): Promise<SessionPayload | null> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/** Data-access guard for server pages/actions: session or redirect to login. */
export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}
