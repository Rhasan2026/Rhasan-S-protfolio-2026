# Free domain: `rhasan.is-a.dev` — CLOSED 2026-12-29

This subdomain pursuit is **closed**. The site's permanent canonical
(domain) is `https://rhasan.codernesthq.online` (Vercel-served; same build
mirrored on Cloudflare Workers). Nothing in code, schema, or docs points
at the is-a.dev domain anymore.

## What was attempted and why it ended

1. **PR #68535** (`rhasanstudio.is-a.dev`, proxied CNAME → Workers):
   closed-denied — incomplete PR template + is-a.dev does not support
   Cloudflare Workers CNAME targets (legacy Pages only).
2. **PR #68539** (`rhasan.is-a.dev`, NS delegation to the owner's
   Cloudflare zone): closed by maintainer doughmination —
   "We do not grant nameserver records to first-time contributors" —
   plus the template bot failing the intentionally unchecked
   non-commercial-use box (this is a commercial agency site; the
   purpose was disclosed honestly in the PR body).

The owner's Cloudflare zone `rhasan.is-a.dev` (pending, with a
pre-provisioned Worker route + proxied apex record) was deleted on
close-out. The fork branch on `Rhasan2026/register` (commit adding
`domains/rhasan.json`) was removed with the fork repo.

## If ever revisited

A future attempt would need either (a) established contributor status
for NS delegation, or (b) a supported record type for the chosen host.
The one-deploy canonical switch procedure (single `SITE_URL` change in
`src/lib/site.ts` + mirrors) remains documented in git history
(commit `c4be74c`) should that ever happen.
