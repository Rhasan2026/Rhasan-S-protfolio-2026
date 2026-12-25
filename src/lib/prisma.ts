import { PrismaClient } from "@prisma/client";

/**
 * Single PrismaClient instance. In development, Next.js hot-reload would
 * otherwise create a new client per reload and exhaust connections, so the
 * instance is cached on globalThis (standard Prisma + Next.js pattern).
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
