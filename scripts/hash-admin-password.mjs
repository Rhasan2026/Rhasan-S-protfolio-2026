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

console.log(bcrypt.hashSync(password, 12));
