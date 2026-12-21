import { NextResponse } from "next/server";
import { connection } from "next/server";
import { promises as fs } from "fs";
import path from "path";

/**
 * Public uptime/health endpoint backing the 60-day maintenance warranty's
 * "uptime monitoring" promise and the footer status indicator.
 * Returns only non-sensitive operational data.
 * `connection()` keeps the handler uncached so uptime is always live.
 */
export async function GET() {
  await connection();

  let dataStore: "ok" | "degraded" = "ok";
  try {
    // Check-only: a public GET must never mutate the filesystem.
    await fs.access(path.join(process.cwd(), "data"));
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
