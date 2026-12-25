"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminCredentials } from "@/lib/auth";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
} from "@/lib/session";
import { rateLimitByIp } from "@/lib/rate-limit";
import type { ActionResult } from "@/lib/actions";

const loginSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(128),
});

const GENERIC_ERROR = "Invalid email or password.";

/**
 * Admin login. Every failure path returns the same generic message (no
 * account enumeration) and is rate-limited to 5 attempts per 10 minutes
 * per IP. On success the session JWT is set as an httpOnly cookie.
 */
export async function loginAction(input: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  try {
    const allowed = await rateLimitByIp("auth:login", 5, 10 * 60 * 1000);
    if (!allowed) {
      return {
        ok: false,
        error: "Too many login attempts — please wait a few minutes and try again.",
      };
    }

    const parsed = loginSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: GENERIC_ERROR };

    const ok = await verifyAdminCredentials(parsed.data.email, parsed.data.password);
    if (!ok) {
      // Security event log — never log the password or submitted email.
      console.warn("[auth] failed login attempt", new Date().toISOString());
      return { ok: false, error: GENERIC_ERROR };
    }

    const token = await createSessionToken(parsed.data.email.trim().toLowerCase());
    (await cookies()).set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });
    return { ok: true };
  } catch (err) {
    console.error("[auth] login failed:", err);
    return { ok: false, error: "Something went wrong. Please try again later." };
  }
}

export async function logoutAction(): Promise<never> {
  (await cookies()).delete(SESSION_COOKIE_NAME);
  redirect("/admin/login");
}
