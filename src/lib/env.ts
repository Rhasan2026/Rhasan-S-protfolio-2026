/**
 * Environment variable access that works in every runtime:
 * 1. process.env (Node.js: Next dev/start, tests, seed scripts)
 * 2. Cloudflare Workers env bindings (vinext/workerd: secrets & vars set
 *    via `cf` or .dev.vars are exposed on `env` from "cloudflare:workers",
 *    NOT on process.env — verified live: login showed "not configured"
 *    when only process.env was checked)
 * The workers import is dynamic + guarded so this module also loads under
 * Node/Next.js/vitest, where it simply falls through to process.env.
 */

let workersEnvCache: Record<string, unknown> | undefined;
let workersEnvTried = false;

async function workersEnv(): Promise<Record<string, unknown> | undefined> {
  if (workersEnvTried) return workersEnvCache;
  workersEnvTried = true;
  try {
    const specifier: string = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ specifier)) as {
      env?: Record<string, unknown>;
    };
    workersEnvCache = mod.env;
  } catch {
    workersEnvCache = undefined;
  }
  return workersEnvCache;
}

export async function getEnv(name: string): Promise<string | undefined> {
  const direct = process.env[name];
  if (direct) return direct;
  const fromWorkers = await workersEnv();
  const value = fromWorkers?.[name];
  return typeof value === "string" && value ? value : undefined;
}
