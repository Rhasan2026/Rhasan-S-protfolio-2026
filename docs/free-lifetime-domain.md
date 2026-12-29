# Free Lifetime Domain — Evaluation & Chosen Setup

Goal: a $0, lifetime domain to use as the site's canonical URL, with a
proper Cloudflare pipeline. Verified 2026-12-28.

## Chosen (already live): `rhasan.codernesthq.online`

- **Cost:** $0 marginal — a subdomain of the owner's own
  `codernesthq.online` domain (DNS at Vercel). Lifetime = as long as the
  parent domain is kept (the only free model that is actually stable).
- **Serving:** Vercel production deployment from this repo (`main`
  pushes auto-deploy, verified repeatedly). Canonical, sitemap, robots,
  schema and `llms.txt` all point at it (`SITE_URL` in `src/lib/site.ts`).
- **Permanent fallback:** `rhasanstudio.rakibul-kimi-batch.workers.dev`
  — the same build on Cloudflare Workers ($0, account-bound subdomain).
  Alias-host 308 redirects to the canonical host in `src/proxy.ts` are **temporarily disabled (2026-12-29)** because codernesthq began returning Vercel `402 DEPLOYMENT_DISABLED`; the mirror serves directly until Vercel reliably returns 200 again, then the redirect is re-enabled in one deploy, so there is exactly one
  indexed URL set. (The `www` hostname additionally needs its Vercel
  domain entry with a redirect to apex — TLS there is terminated by
  Vercel, outside this repo.)
- **Cloudflare pipeline:** Workers deployment via vinext
  (`npm run deploy:vinext`, Hyperdrive → Supabase) from every `main`
  push via Workers Builds as well; Vercel deploys the same commit in
  parallel. Either host alone can serve the full site.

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
the one already live: **your own `codernesthq.online` subdomain as
canonical + the Cloudflare Workers subdomain as permanent fallback**,
with alias hosts redirecting to the canonical. If a root domain is
ever desired, `rhasanstudio.com` at Cloudflare's at-cost $11.17/yr is
the upgrade path — switching later is the documented one-line change
in `src/lib/site.ts` plus mirrors.
