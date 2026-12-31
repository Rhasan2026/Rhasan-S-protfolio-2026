import type { Metadata } from "next";
import { PageHero, Reveal } from "@/components/dynamic/DynamicLayouts";
import PricingTiers from "@/components/pricing/PricingTiers";
import FinalCta from "@/components/ui/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const GUIDE_URL = "/guides/saas-pricing-guide";

export const metadata: Metadata = {
  title: "SaaS Pricing Guide | Next.js, Rust & AI Costs",
  description:
    "What a production SaaS MVP really costs: fixed tiers from $490 to $4,900+, add-on pricing, cost drivers and hidden costs — by RhasanStudio (Rhasan@dev).",
  alternates: { canonical: GUIDE_URL },
  openGraph: {
    title: "SaaS Pricing Guide | Fixed-Price Next.js, Rust & AI Builds",
    description:
      "Fixed-price SaaS tiers from $490, add-on costs, timeline expectations and the hidden costs of hourly and no-code builds.",
    url: GUIDE_URL,
  },
};

const COST_DRIVERS = [
  {
    title: "Accounts, roles & billing",
    body: "Authentication, role-based access control, Stripe/SSLCommerz payments and an admin dashboard are the core every tier includes — the more custom workflow rules, the higher the scope.",
  },
  {
    title: "AI & data complexity",
    body: "A pgvector RAG pipeline with reranking and citation grounding costs more than a static site because retrieval quality has to be engineered and tested, not just wired up.",
  },
  {
    title: "Performance-critical backends",
    body: "Rust (Axum) microservices and WebAssembly processors are priced by how much latency and throughput the system must guarantee — sub-5ms p95 is a different build than a standard CRUD API.",
  },
  {
    title: "Design & 3D surface",
    body: "Custom design systems and Three.js scenes (configurators, shaders, 60fps budgets) are optional layers on top of the application core, priced as add-ons you can stage later.",
  },
  {
    title: "Integrations & automation",
    body: "Third-party APIs, lead enrichment pipelines and programmatic SEO generation are scoped per integration — each one is a fixed add-on, never an open hourly meter.",
  },
];

export default function SaasPricingGuidePage() {
  return (
    <div className="bg-dot-grid">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "SaaS Pricing Guide: Fixed-Price Next.js, Rust & AI Build Costs",
          description:
            "What a production SaaS MVP really costs: fixed tiers from $490 to $4,900+, add-on pricing, cost drivers and hidden costs.",
          url: `${SITE_URL}${GUIDE_URL}`,
          datePublished: "2026-12-30",
          dateModified: "2026-12-30",
          author: { "@id": `${SITE_URL}/about#founder` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}${GUIDE_URL}`,
        }}
      />
      <PageHero
        eyebrow="/ Guides & Pricing"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Guides" },
          { name: "SaaS Pricing Guide", href: GUIDE_URL },
        ]}
        title="SaaS MVP pricing,"
        accentTitle="without the hourly meter."
        description="A production SaaS MVP from RhasanStudio costs a fixed $490–$20,000 depending on scope: starter sites from $490, full-stack web apps from $1,490, AI/RAG SaaS from $2,490, and enterprise Rust ecosystems from $4,900 — every tier includes domain & DevOps setup and 2 months of free maintenance."
        badges={
          <>
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-[12px] text-accent">
              FIXED-PRICE FROM $490
            </span>
            <span className="flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/10 px-3.5 py-2 font-mono text-[12px] text-accent-emerald">
              60-DAY FREE MAINTENANCE
            </span>
          </>
        }
      />

      {/* What drives the price */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="drivers-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Cost Drivers
          </p>
          <h2 id="drivers-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            What you actually pay for.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            Five things move a quote up or down. Everything else — project management theatre, account
            managers, junior handoffs — is priced at zero here, because you work directly with the
            architect who builds it.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COST_DRIVERS.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <div className="bento-card h-full rounded-2xl p-5">
                <p className="font-mono text-[11px] font-bold tracking-widest text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-display text-base font-bold text-primary">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{d.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <div className="bento-card flex h-full flex-col justify-between rounded-2xl p-5">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-widest text-accent">06</p>
                <h3 className="mt-2 font-display text-base font-bold text-primary">Your scope, priced in 60 seconds</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  Pick a base tier, toggle the add-ons, and see the fixed estimate instantly — no calls
                  required to get a number.
                </p>
              </div>
              <a href="/services#quote" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-primary">
                Open the quote calculator
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The tiers */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="tiers-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Tiers
          </p>
          <h2 id="tiers-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Fixed bases, optional modules.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            These are the exact configurations behind the calculator below the services page. Add-ons
            (Rust microservice +$1,500, Three.js scene +$900, custom RAG pipeline +$2,000, lead-gen
            automation +$1,800) stack on any base — you only pay for the modules you switch on.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8">
            <PricingTiers />
          </div>
        </Reveal>
      </section>

      {/* Hidden costs */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="hidden-costs-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Other Quote
          </p>
          <h2 id="hidden-costs-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            What hourly and no-code really cost.
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="bento-card h-full rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-primary">Hourly agency billing</h3>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                At $100–$200/hr, a $12,000 custom build is 60–120 billed hours before the first
                invoice surprise. Every meeting, revision loop and junior handoff is metered —
                and you still may not own clean, documented code at the end.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bento-card h-full rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-primary">No-code subscriptions</h3>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Builder fees look small monthly and compound forever, with per-seat pricing, export
                limits and performance ceilings. When traffic or logic outgrows the builder, the
                rebuild starts from zero — usually inside 12–18 months.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-secondary">
            Fixed-price custom code flips both curves: one scoped fee, an asset you own outright in
            your own repositories, and hosting on free tiers (Cloudflare/Vercel) until revenue
            outgrows them — then you pay infrastructure at cost, not rent to a platform.
          </p>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="guide-faq-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Pricing FAQ
          </p>
          <h2 id="guide-faq-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Asked before every build.
          </h2>
        </Reveal>
        <div className="mt-8 space-y-3">
          {[
            {
              q: "Why fixed price instead of hourly?",
              a: "Because scope is agreed before the meter starts. You pick a base tier, switch on add-ons, and the calculator shows the exact estimate — if the build needs more, that is scoped and priced as a change before work begins, never discovered on an invoice.",
            },
            {
              q: "What is not included in the tier price?",
              a: "Third-party services stay in your name and at cost: domain renewals, any paid SaaS subscriptions you choose (analytics, email), and usage-based AI API costs. Hosting runs on free tiers (Cloudflare/Vercel) to start, and the 60-day warranty covers bug fixes, monitoring and security patches after launch.",
            },
            {
              q: "Can we start small and expand later?",
              a: "Yes — that is the point of the tiers. Launch on Starter ($490) or Growth ($1,490), then add modules (RAG pipeline, lead-gen automation, Rust microservice, 3D scene) as revenue justifies them. Your codebase is production-grade from day one, so expanding is an add-on, not a rebuild.",
            },
          ].map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details className="group rounded-xl border border-border-subtle bg-elevated/60 px-5 py-4 open:border-accent/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
