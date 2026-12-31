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
- **Aliases still serving:** `rhasan.codernesthq.online` (Vercel, same
  repo auto-deploy) and the workers.dev mirror both serve the identical
  build with canonicals pointing at rhasan.pages.dev — one indexed URL
  set, three serving hosts, zero cost.
- **Cloudflare pipeline:** Workers deployment via vinext
  (`npm run deploy:vinext`, Hyperdrive → Supabase) from every `main`
  push via Workers Builds as well; Vercel deploys the same commit in
  parallel. The Pages proxy is deployed separately (source versioned at
  `infra/pages-proxy/_worker.js`; redeploy via
  `cf pages deployments create rhasan --pages-build-output-dir infra/pages-proxy`)
  and only forwards —
  all application logic lives in the single Workers build, so the two
  hosts can never drift apart in content.

## Evaluated and rejected

| Option | Price | Why not |
|---|---|---|
| `rhasandev.com` / `rhasanstudio.com` (Cloudflare Registrar) | $11.17/yr at cost, renewal identical | Not $0. Best paid option if a root domain is ever wanted — check availability before buying (both were free 2026-12-27). |
| `*.is-a.dev` | $0 | Denied twice: Workers CNAME unsupported (#68535), NS records not granted to first-time contributors (#68539), plus a non-commercial attestation this commercial site cannot truthfully make. Closure record: `docs/free-domain/README.md`. |
| `*.js.org` | $0 | Requires GitHub Pages hosting for a JS project — incompatible with this full-stack Workers/Vercel deployment. |
| DuckDNS / dynv6 / afraid.org | $0 | Dynamic-DNS services for home hosts: account + token upkeep, inactivity reclaim risk, weak domain reputation for SEO/trust. |
| `eu.org` | $0 | Manual review queue (days–weeks), personal-data verification, slower/less certain than the owned subdomain already in production. |
| `*.pages.dev` / `*.vercel.app` platform subdomains | $0 | Perfectly fine fallbacks (already have the Vercel one in `sameAs`), but publisher-controlled subdomains are weaker brand signals than your own domain. |

## Bottom line

There is no $0 way to *own* a root domain for life; every genuinely
free option is a subdomain under someone else's zone with rules,
review queues, or reclaim risk. The strongest free lifetime setup is
the one already live: **your own free `rhasan.pages.dev` subdomain as canonical** (edge proxy to the Workers origin), with codernesthq.online and the workers.dev subdomain as permanent serving aliases. If a root domain is ever desired, `rhasanstudio.com` at Cloudflare's at-cost $11.17/yr is the upgrade path — switching later is the documented one-line change in `src/lib/site.ts` plus mirrors.
