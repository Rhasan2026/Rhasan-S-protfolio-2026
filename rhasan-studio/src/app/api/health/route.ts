import { NextResponse } from "next/server";
import { connection } from "next/server";
import { prisma } from "@/lib/store";

/**
 * Public uptime/health endpoint backing the 60-day maintenance warranty's
 * "uptime monitoring" promise and the footer status indicator.
 * Returns only non-sensitive operational data.
 * `connection()` keeps the handler uncached so uptime is always live.
 */
export async function GET() {
  await connection();

  let database: "ok" | "degraded" = "ok";
  try {
    // Ping the database
    await prisma.$queryRaw`SELECT 1`;
  } catch (err) {
    console.error("Health check database error:", err);
    database = "degraded";
  }

  const body = {
    status: database === "ok" ? "ok" : "degraded",
    service: "rhasanstudio-web",
    checks: {
      database,
      server: "ok",
    },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(body, {
    status: body.status === "ok" ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
