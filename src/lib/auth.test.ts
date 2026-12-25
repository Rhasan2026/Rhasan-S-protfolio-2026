import { describe, it, expect, beforeEach, afterEach } from "vitest";
import bcrypt from "bcryptjs";
import { createSessionToken, verifySessionToken } from "@/lib/session";
import { verifyAdminCredentials, isAdminConfigured } from "@/lib/auth";

const SECRET = "test-session-secret-at-least-32-chars!!";
const EMAIL = "admin@example.com";
const PASSWORD = "correct horse battery staple";

const saved = { ...process.env };

beforeEach(() => {
  process.env.SESSION_SECRET = SECRET;
  process.env.ADMIN_EMAIL = EMAIL;
  process.env.ADMIN_PASSWORD_HASH = bcrypt.hashSync(PASSWORD, 4);
});

afterEach(() => {
  process.env = { ...saved };
});

describe("session tokens", () => {
  it("round-trips: a created token verifies back to the admin identity", async () => {
    const token = await createSessionToken(EMAIL);
    const payload = await verifySessionToken(token);
    expect(payload?.email).toBe(EMAIL);
    expect(payload?.role).toBe("admin");
  });

  it("rejects a tampered token", async () => {
    const token = await createSessionToken(EMAIL);
    const tampered = token.slice(0, -3) + "xxx";
    await expect(verifySessionToken(tampered)).resolves.toBeNull();
  });

  it("rejects a token signed with a different secret", async () => {
    const token = await createSessionToken(EMAIL);
    process.env.SESSION_SECRET = "a-completely-different-secret-value-32ch";
    await expect(verifySessionToken(token)).resolves.toBeNull();
  });

  it("rejects an expired token", async () => {
    const token = await createSessionToken(EMAIL, new Date(Date.now() - 1000));
    await expect(verifySessionToken(token)).resolves.toBeNull();
  });

  it("fails closed (null) when SESSION_SECRET is missing, and refuses to sign", async () => {
    const token = await createSessionToken(EMAIL);
    delete process.env.SESSION_SECRET;
    await expect(verifySessionToken(token)).resolves.toBeNull();
    await expect(createSessionToken(EMAIL)).rejects.toThrow();
  });
});

describe("admin credentials", () => {
  it("accepts the correct email + password", async () => {
    await expect(verifyAdminCredentials(EMAIL, PASSWORD)).resolves.toBe(true);
  });

  it("rejects a wrong password with the same boolean as a wrong email (no user enumeration)", async () => {
    await expect(verifyAdminCredentials(EMAIL, "wrong-password")).resolves.toBe(false);
    await expect(verifyAdminCredentials("nobody@example.com", PASSWORD)).resolves.toBe(false);
  });

  it("rejects everything when admin env is not configured", async () => {
    delete process.env.ADMIN_EMAIL;
    delete process.env.ADMIN_PASSWORD_HASH;
    expect(await isAdminConfigured()).toBe(false);
    await expect(verifyAdminCredentials(EMAIL, PASSWORD)).resolves.toBe(false);
  });
});
