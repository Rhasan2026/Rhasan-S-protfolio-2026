# Free domain: `rhasanstudio.is-a.dev` (main domain)

Free developer subdomain (via [is-a.dev](https://is-a.dev)) used as the
site's **canonical main domain** (`SITE_URL` in `src/lib/site.ts` since
2026-12-27; the previous `rhasanstudio.com` canonical did not resolve).

## Current status (verified 2026-12-27)

- The zone **`rhasanstudio.is-a.dev` exists in the owner's Cloudflare
  account** with status **pending**, nameservers
  `leia.ns.cloudflare.com` + `lloyd.ns.cloudflare.com` (verified via the
  Cloudflare API). The zone is **fully pre-provisioned** for activation:
  Worker route `rhasanstudio.is-a.dev/*` → script `rhasanstudio` and a
  proxied apex A record are already created (2026-12-27, via API), so
  the domain serves the site automatically the moment delegation lands
  — no dashboard steps remain after the PR merge.
- **Public DNS still serves is-a.dev's "Available Domain" parking page**
  (Server: GitHub.com). Adding the zone in one's own Cloudflare account
  does not change public DNS — only the parent zone (`is-a.dev`) can
  delegate it, which happens when the registration below is merged.
- The live site is served at
  `rhasanstudio.rakibul-kimi-batch.workers.dev` meanwhile, with all
  canonicals/sitemap/robots already pointing at the is-a.dev domain.

- **Registration PR opened 2026-12-27:** [#68144](https://github.com/is-a-dev/register/pull/68144)
  (branch `register-rhasanstudio` on fork `Rhasan2026/register`, NS delegation file) —
  pending maintainer review/merge; the steps below are already done.

## Activate it: submit the registration (manual, ~2 minutes)

is-a.dev requires the GitHub account owner to submit personally — do not
delegate the PR itself. The registration file in this folder now uses
**NS delegation** to the owner's Cloudflare zone (so the dashboard zone
above becomes the authoritative DNS once merged):

1. Fork <https://github.com/is-a-dev/register>.
2. In your fork, create `domains/rhasanstudio.json` with exactly the
   content of [`rhasanstudio.json`](./rhasanstudio.json) in this folder
   (NS records: `leia.ns.cloudflare.com`, `lloyd.ns.cloudflare.com`).
3. Open a pull request from your fork to `is-a-dev/register` (base: `main`),
   title it e.g. `Register rhasanstudio.is-a.dev`.
4. Wait for review. If changes are requested, apply them on the PR branch.
5. Once merged, the NS delegation publishes within minutes and Cloudflare
   flips the zone from **pending → active** automatically (propagation
   can take up to a few hours).

Fallback if reviewers prefer a CNAME instead of NS delegation: use
`{"owner":{"username":"Rhasan2026"},"records":{"CNAME":"rhasanstudio.rakibul-kimi-batch.workers.dev"},"proxied":true}`
and delete the idle zone from the owner's Cloudflare account afterwards.

## After the zone is active (attach the Worker)

1. Nothing to click: the Worker route and proxied apex record were
   pre-created in the zone on 2026-12-27 (see Status above), so the
   domain serves the Worker as soon as the zone activates. If for any
   reason it does not, fall back to Dashboard → **Workers & Pages →
   `rhasanstudio` → Settings → Domains & Routes → Add → Custom Domain**
   → `rhasanstudio.is-a.dev` (HTTPS is automatic via the zone certificate).
2. Verify the app (not a parking page) with
   `curl https://rhasanstudio.is-a.dev/api/health` — expect JSON with
   `"dataStore":"ok"`, plus `200` on `/`, `/work` and `/services`.
3. Optional final step (one small deploy, ask the agent): add a
   host-based 308 redirect in `src/proxy.ts` sending
   `rhasanstudio.rakibul-kimi-batch.workers.dev` traffic to the main
   domain, so the workers.dev URL is never shared or indexed separately.
   Do **not** enable that redirect before step 2 passes — until then the
   workers.dev host is the only serving URL.

## Notes

- No Worker-side configuration is needed for the CNAME fallback path;
  for the NS path the zone must be active before the custom domain can
  attach (Cloudflare API returns no domains while pending — verified).
- Canonical policy (updated 2026-12-27): the canonical URL in code
  (`src/lib/site.ts`, single source for metadata/sitemap/robots/schema)
  is the serving host `https://rhasanstudio.rakibul-kimi-batch.workers.dev`.
  It was briefly pointed at this is-a.dev domain the same day, then
  reverted because this domain does not serve the site until the
  delegation above merges. If/when PR #68144 merges and the domain
  actually serves the Worker, switch `SITE_URL` back to
  `https://rhasanstudio.is-a.dev` in that one place (plus the mirrored
  test constant and llms.txt URLs) in the same deploy that verifies
  activation.
