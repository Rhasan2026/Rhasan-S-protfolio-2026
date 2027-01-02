#!/usr/bin/env node
// Cloudflare Pages build wrapper: runs the vinext build, then repackages
// its Workers-format output (.cloudflare/output/v1) into an advanced-mode
// Pages deployment directory:
//   pages-dist/_worker.js   (proxies to the Workers origin so the exact
//                            same built app serves a pages.dev host)
//   pages-dist/<assets…>    (static assets only, minus the origin worker)
//
// The app itself is NOT rebuilt for Pages — Pages forwards to the
// rhasanstudio Worker, which is deployed from the same commit via
// `npm run deploy:vinext`. This keeps one canonical build serving every
// host (pages.dev canonical, workers.dev + vercel mirrors).
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { execSync } from "node:child_process";

execSync("npm run build:vinext", { stdio: "inherit" });

const workerAssets = ".cloudflare/output/v1/workers/default/assets";
const proxySrc = "infra/pages-proxy/_worker.js";
const outDir = "pages-dist";

if (!existsSync(workerAssets)) {
  throw new Error(`vinext assets not found at ${workerAssets} — did build:vinext run?`);
}
if (!existsSync(proxySrc)) {
  throw new Error(`pages proxy worker not found at ${proxySrc}`);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(workerAssets, outDir, { recursive: true });
cpSync(proxySrc, `${outDir}/_worker.js`);

console.log(`Pages deployment assembled in ${outDir}/ (assets + _worker.js proxy)`);
