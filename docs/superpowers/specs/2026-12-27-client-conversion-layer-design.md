# Client Conversion Layer — Design

Date: 2026-12-27 · Status: implemented 2026-12-27 (commit 85fad85, deployed); approved by owner ("Build it now")

## Intent

Grab client attention and convert visitors into enquiries on every page,
without redesigning the verified site. The site already converts on desktop
(hero CTAs, FAQ band, FinalCta, footer actions); the gaps are mobile
(reachable next step disappears after hero/footer) and demo follow-through
on `/work`.

## Approaches considered

1. **Conversion layer (chosen)** — persistent but unobtrusive contact
   affordances: floating WhatsApp button (desktop), sticky mobile CTA bar,
   per-demo CTAs on `/work`, response-time microcopy under hero CTAs.
   Low risk, reuses existing constants (`WHATSAPP_URL`) and routes.
2. **Exit-intent / timed popups** — rejected: annoying, anti-pattern,
   damages trust and mobile UX.
3. **Full visual redesign first** — rejected for now: high risk to a
   verified live site for marginal gain; conversion layer ships first.

## Design

- `FloatingWhatsApp` (client): fixed bottom-left, emerald circle,
  `aria-label="Chat on WhatsApp"`, `lg:flex hidden` (mobile uses the sticky
  bar instead, so no overlap), hidden on `/admin*` via `usePathname`.
- `StickyMobileCta` (client): fixed bottom bar, `lg:hidden`, glass
  (`bg-obsidian/85 backdrop-blur-xl`), safe-area bottom padding, two
  actions: *Get a Free Quote* (`/services#quote`) and *WhatsApp*.
  Footer bottom padding extended on mobile (`pb-24 lg:pb-10`) so the bar
  never obscures footer content. Hidden on `/admin*`.
- Hero microcopy under the CTA row: "Replies within 24 hours · Fixed-price
  proposal, no obligation" (both already claimed elsewhere on the site).
- `/work` sections (HRM, CRM, LeadGen): one-line CTA under each demo —
  "Want this for your company? Scope it in 60 seconds" linking to the
  quote calculator. Demo panels keep their "Demo data" labelling.

## Non-goals

No new pages, no popup modals, no fabricated stats/testimonials, no change
to the existing design system, navbar, or booking/quote flows.

## Verification

tsc/lint/vitest green, both builds green, deployed to Cloudflare Workers,
live checks: floating WhatsApp `aria-label`, sticky bar links, hero
microcopy, per-demo CTA lines, `/api/health` DB-ok. Localhost (3200)
serving the same build.
