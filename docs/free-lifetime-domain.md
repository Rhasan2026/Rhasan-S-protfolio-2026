# Free Lifetime Domain — Evaluation & Chosen Setup

Goal: a $0, lifetime domain to use as the site's canonical URL, with a
proper Cloudflare pipeline. Verified 2026-12-28.

## Chosen (live since 2026-12-30): `rhasan.pages.dev`

- **Cost:** $0 forever — a free Cloudflare Pages subdomain reserved to
  this account (project `rhasan`). Lifetime = as long as the (also free)
  Cloudflare account exists; no renewal fees, no registrar, no expiry.
- **Serving:** a Pages `_worker.js` edge proxy forwards every request to
  the proven Workers origin
  (`rhasanstudio.rakibul-kimi-batch.workers.dev`, same git build),
  rewriting redirect `Location`s and stripping `Domain` from cookies so
  sessions bind to the pages.dev host. Canonical, sitemap, robots,
  schema and `llms.txt` all point at `https://rhasan.pages.dev`
  (`SITE_URL` in `src/lib/site.ts`).
- **Mirror still serving:** `rhasanstudio.rakibul-kimi-batch.workers.dev` (same build via Workers Builds),
  with canonicals pointing at rhasan.pages.dev. The former
  `rhasan.codernesthq.online` Vercel alias was **removed 2026-12-30**
  (its deployment had been disabled upstream; the domain is no longer
  referenced anywhere in code, schema, or docs) — canonical** (edge proxy to the Workers origin), with the workers.dev subdomain as the permanent serving mirror. If a root domain is ever desired, `rhasanstudio.com` at Cloudflare's at-cost $11.17/yr is the upgrade path — switching later is the documented one-line change in `src/lib/site.ts` plus mirrors.
