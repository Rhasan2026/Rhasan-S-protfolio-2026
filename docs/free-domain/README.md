# Free domain: `rhasanstudio.is-a.dev`

Free developer subdomain (via [is-a.dev](https://is-a.dev)) pointing at the
live Cloudflare Worker: `rhasanstudio.rakibul-kimi-batch.workers.dev`.

Availability was checked on 2026-12-25 and rechecked on 2026-12-27:
no `domains/rhasanstudio.json` exists in `is-a-dev/register` yet (raw file
returns 404) and the name still shows is-a.dev's "Available Domain" page,
so it remains free to register.

## Submit the registration (manual, ~2 minutes)

is-a.dev requires the GitHub account owner to submit personally — do not
delegate the PR itself.

1. Fork <https://github.com/is-a-dev/register>.
2. In your fork, create `domains/rhasanstudio.json` with exactly the content
   of [`rhasanstudio.json`](./rhasanstudio.json) in this folder.
3. Open a pull request from your fork to `is-a-dev/register` (base: `main`),
   title it e.g. `Register rhasanstudio.is-a.dev`.
4. Wait for review. If changes are requested, apply them on the PR branch.
5. Once merged, DNS publishes within a few minutes.

## After merge

- Open <https://rhasanstudio.is-a.dev> — it should serve the same live
  Worker (Cloudflare-proxied CNAME, HTTPS via the zone certificate).
- Verify the app (not a parking page) with
  `curl https://rhasanstudio.is-a.dev/api/health` — expect JSON with
  `"dataStore":"ok"`, and a `200` on `/`, `/work` and `/services`.
- Nothing else to configure on the Worker: no custom-domain attachment is
  needed (or possible) for an externally-managed zone; requests reach this
  Worker via the CNAME target.
- The canonical site URL in code was switched to
  `https://rhasanstudio.is-a.dev` on 2026-12-27 (`src/lib/site.ts`, the
  single source for metadata/sitemap/robots/schema; the previous
  `rhasanstudio.com` canonical did not resolve at all). Until the merge
  above, the site is served at the worker host
  `rhasanstudio.rakibul-kimi-batch.workers.dev` with canonicals already
  pointing at this domain, so DNS activation needs no code change.
