# Free domain: `rhasan.is-a.dev`

Free developer subdomain (via [is-a.dev](https://is-a.dev)) intended as the
site's **canonical main domain** once active. Canonical today remains
`https://rhasan.codernesthq.online` (Vercel-served; the same build also
runs on Cloudflare Workers at the CNAME target below).

## Pipeline (Cloudflare ↔ is-a.dev)

```
Visitor
  → rhasan.is-a.dev            (is-a.dev zone, proxied CNAME)
  → rhasanstudio.rakibul-kimi-batch.workers.dev   (Cloudflare Workers)
  → Worker script "rhasanstudio" (vinext build, Hyperdrive → Supabase)
```

- The registration (`rhasan.json` in this folder) is a **proxied CNAME**
  to the Worker hostname, so no zone needs to exist in the owner's
  Cloudflare account and no Worker custom-domain attachment is required:
  the parent zone's proxy routes straight to the Worker script.
- HTTPS is terminated at the Cloudflare edge with the parent zone's
  certificate; the Worker itself always serves HTTPS on workers.dev.
- Lifetime notes: keep the registration maintained (respond to any
  is-a.dev activity/renewal checks in the owner email), and if the
  Worker is ever renamed, update the CNAME target via a fresh PR.

## Status (verified 2026-12-28)

- Name was free: `domains/rhasan.json` absent from `is-a-dev/register`
  (404) and no zone for it in the owner's Cloudflare account.
- **Registration PR submitted and open:**
  [#68535 `Register rhasan.is-a.dev`](https://github.com/is-a-dev/register/pull/68535)
  (fork `Rhasan2026/register`, file on fork `main`).
- Until maintainers merge: public DNS still shows the is-a.dev
  "Available Domain" parking page (GitHub Pages via the parent zone).
  The site itself is unaffected — it serves normally at the codernesthq
  canonical domain and the workers.dev mirror.

## After merge: activate (one deploy, no other steps)

1. Verify serving (DNS propagation can take minutes to a few hours):
   `curl https://rhasan.is-a.dev/api/health` → expect JSON with
   `"dataStore":"ok"` (not the parking page), and `<title>` on `/`.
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
