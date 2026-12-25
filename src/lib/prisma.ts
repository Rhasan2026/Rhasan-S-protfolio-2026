import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { getEnv } from "@/lib/env";

/**
 * Prisma client factory (async) — driver-adapter based in every runtime,
 * because the binary query engine cannot run in Cloudflare Workers
 * (workerd disallows the eval/binary loading it needs).
 *
 * - Cloudflare Workers (vinext production): the WASM client entrypoint
 *   (`@prisma/client/wasm`, dynamically imported only on this branch) with
 *   a fresh pg Pool fed by the Hyperdrive binding's connectionString.
 *   A NEW client+pool per call is deliberate: workerd terminates TCP
 *   sockets between requests, so pooled connections hang on reuse
 *   (verified live: alternating 200/hang with a cached pool).
 * - Node runtime (next dev/start, tests): standard client (library
 *   engine) + pg adapter via DATABASE_URL, cached as a singleton.
 *
 * The `cloudflare:workers` import is dynamic + guarded so this module
 * also loads under Node/Next.js/vitest. (prisma/seed.ts intentionally
 * uses its own standard client — it only ever runs on Node.)
 */

type WorkersEnv = { HYPERDRIVE?: { connectionString?: string } };

let cachedNodeClient: Promise<PrismaClient> | undefined;

async function createNodeClient(): Promise<PrismaClient> {
  const connectionString = await getEnv("DATABASE_URL");
  if (!connectionString) {
    throw new Error("No database connection string: set DATABASE_URL or bind HYPERDRIVE.");
  }
  return new PrismaClient({
    adapter: new PrismaPg(new Pool({ connectionString })),
  });
}

export async function getPrisma(): Promise<PrismaClient> {
  try {
    const specifier: string = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ specifier)) as { env?: WorkersEnv };
    const connectionString = mod.env?.HYPERDRIVE?.connectionString;
    if (connectionString) {
      const { PrismaClient: WasmPrismaClient } = await import("@prisma/client/wasm");
      return new WasmPrismaClient({
        adapter: new PrismaPg(new Pool({ connectionString })),
      }) as unknown as PrismaClient;
    }
    console.warn("[prisma] cloudflare:workers env present but no HYPERDRIVE connectionString; falling back to DATABASE_URL");
  } catch {
    // Not running in workerd — fall through to the Node client.
  }
  cachedNodeClient ??= createNodeClient();
  return cachedNodeClient;
}
