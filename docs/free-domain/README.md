# Free domain: `rhasan.is-a.dev`

Free developer subdomain (via [is-a.dev](https://is-a.dev)) intended as the
site's **canonical main domain** once active. Canonical today remains
`https://rhasan.codernesthq.online` (Vercel-served; the same build also
runs on Cloudflare Workers at the workers.dev mirror).

## Pipeline (Cloudflare ↔ is-a.dev)

```
Visitor
  → rhasan.is-a.dev            (is-a.dev parent zone delegates NS)
  → owner Cloudflare zone      (leia/lloyd.ns.cloudflare.com, pending)
  → proxied apex record + Worker route  rhasan.is-a.dev/* → rhasanstudio
  → Worker script "rhasanstudio" (vinext build, Hyperdrive → Supabase)
```

- The registration (`rhasan.json` in this folder) requests **NS
  delegation** to the owner's Cloudflare zone. NS delegation is the
  supported path for Cloudflare Workers: a direct proxied **CNAME to a
  `*.workers.dev` target is rejected by is-a.dev** ("we cannot directly
  support Cloudflare Workers; we do support legacy Cloudflare Pages" —
  maintainer response on PR #68535, closed unmerged for that plus an
  incomplete PR template).
- The zone was created in the owner's Cloudflare account on 2026-12-27
  and pre-provisioned the same day: Worker route
  `rhasan.is-a.dev/*` → `rhasanstudio` and a proxied apex A record, so
  the domain serves the Worker automatically the moment delegation
  lands. HTTPS is automatic via the zone certificate.
- Lifetime notes: keep the registration maintained (respond to any
  is-a.dev activity/renewal checks), and if the zone's nameservers ever
  change, update the NS records via a fresh PR.

## Status (verified 2026-12-28)

- **Registration PR [#68539](https://github.com/is-a-dev/register/pull/68539)
  is open** (NS delegation, full PR template, owner `email` included).
  The non-commercial-use checkbox is **intentionally left unchecked**
  and the commercial freelance purpose is disclosed plainly in the PR
  body: is-a.dev's template requires attesting the site is not for
  commercial use, which an agency site with pricing cannot truthfully
  claim — maintainers decide eligibility transparently.
- Previous attempt PR #68535 (old `rhasanstudio.is-a.dev`, CNAME) was
  closed-denied: incomplete template + unsupported Workers CNAME target.
- Until #68539 merges: public DNS still shows the is-a.dev
  "Available Domain" parking page; the owner's zone stays pending; the
  site itself is unaffected (canonical codernesthq, fully live).

## After merge: activate (one deploy, no other steps)

1. Verify serving (delegation propagation can take minutes–hours):
   `curl https://rhasan.is-a.dev/api/health` → expect JSON with
   `"dataStore":"ok"` (not the parking page), and the site `<title>` on `/`.
2. Switch the canonical domain in code (single source + mirrors):
   - `src/lib/site.ts`: `SITE_URL` → `https://rhasan.is-a.dev`
   - `src/components/seo/JsonLdSchema.test.tsx`: `SITE` constant
   - `public/llms.txt`: replace `rhasan.codernesthq.online` URLs
   - `README.md`: header links + Domain status bullet
   - GitHub repo About: homepage → `https://rhasan.is-a.dev/`
   Sitemap, robots, JSON-LD `@id`s and metadata canonicals follow
   `SITE_URL` automatically.
3. Deploy (Workers) + push (triggers Vercel redeploy), re-verify
   canonical/sitemap/robots on the new domain, and resubmit IndexNow.
4. Optional hardening once stable: host-based 308 redirects in
   `src/proxy.ts` from the codernesthq and workers.dev hosts to
   `rhasan.is-a.dev` (same path/query) — only enable after step 1 passes
   on the new domain, never before.
