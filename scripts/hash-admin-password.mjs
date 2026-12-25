#!/usr/bin/env node
/**
 * Hash an admin password for ADMIN_PASSWORD_HASH in .env.
 *
 * Usage:
 *   node scripts/hash-admin-password.mjs 'your-new-password'
 *
 * Note: a password passed as a CLI argument can show up in shell history /
 * process lists. For shared machines, prefer running this interactively or
 * clearing history afterwards. Minimum 8 characters; use a long passphrase.
 */
import bcrypt from "bcryptjs";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error("Usage: node scripts/hash-admin-password.mjs '<password>' (min. 8 characters)");
  process.exit(1);
}
// bcrypt only consumes the first 72 bytes of input; reject longer passwords
// outright instead of silently truncating them.
if (Buffer.byteLength(password, "utf8") > 72) {
  console.error("Password must be at most 72 bytes (bcrypt input limit).");
  process.exit(1);
}

// bcrypt generates a fresh random 128-bit salt per hash and embeds it in the
// output ($2b$12$<salt><hash>), so identical passwords never produce the
// same hash. Cost factor 12 (~250ms per verify) balances security/latency.
console.log(bcrypt.hashSync(password, 12));
