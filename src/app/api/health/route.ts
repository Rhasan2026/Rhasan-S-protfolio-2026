import { NextResponse } from "next/server";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Public uptime/health endpoint backing the 60-day maintenance warranty's
 * "uptime monitoring" promise.
 * Returns only non-sensitive operational data.
 * `connection()` keeps the handler uncached so uptime is always live.
 *
 * The data-store check pings the database via Prisma. (The previous
 * file-store check looked for a `data/` directory on disk, which does not
 * exist on a fresh deploy and reported a healthy app as degraded.)
 */
export async function GET() {
  await connection();

  let dataStore: "ok" | "degraded" = "ok";
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dataStore = "degraded";
  }

  const body = {
    status: dataStore === "ok" ? "ok" : "degraded",
    service: "rhasanstudio-web",
    checks: {
      dataStore,
      server: "ok",
    },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(body, {
    status: body.status === "ok" ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
