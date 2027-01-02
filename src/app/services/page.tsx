import type { Metadata } from "next";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import PricingTiers from "@/components/pricing/PricingTiers";
import ScopeCalculator from "@/components/pricing/ScopeCalculator";
import SystemBlueprintSvg from "@/components/architecture/SystemBlueprintSvg";
import BentoPipeline, { type BentoStage } from "@/components/flow/BentoPipeline";
import { RustSystemsIcon, ReaEngineIcon, FullStackIcon, RagPipelineIcon } from "@/components/brand/ServiceIcons";
import { Palette, Code, GitBranch, Check, X, Server, Cpu, Box, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Quote Calculator from $490",
  description: "Build production-ready B2B SaaS, AI RAG systems and custom web apps with Next.js, TypeScript, FastAPI and PostgreSQL. Fixed pricing from $490.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "RhasanStudio Services | Software Engineering $490–$20,000",
    description:
      "Four fixed-price tiers plus an interactive scope calculator. 2 months free maintenance on every build.",
    url: "/services",
  },
};

const DELIVERY_STANDARDS = [
  {
    icon: RustSystemsIcon,
    title: "Rust & WASM engineering",
    text: "Axum/Tokio microservices and WebAssembly image & data processors, memory-safe and blazing fast.",
  },
  {
    icon: ReaEngineIcon,
    title: "REA real-time agents",
    text: "Event bus architecture with recommendation engine agents and live WebSocket telemetry.",
  },
  {
    icon: FullStackIcon,
    title: "Type-safe end to end",
    text: "From the Prisma schema to the React 19 component tree, one type system, no drift, no surprises.",
  },
  {
    icon: RagPipelineIcon,
    title: "AI done properly",
    text: "Hybrid pgvector retrieval, reranking and citation grounding, answers your users can trust.",
  },
];

const SERVICE_MODULE_STAGES: BentoStage[] = [
  { icon: Code, title: "Next.js 16 App", text: "App Router, React 19 and SSR/ISR tuned per route, from marketing pages to authenticated dashboards.", output: "App Router · React 19 · SSR/ISR" },
  { icon: Server, title: "Rust API Core", text: "Axum and Tokio services with WASM processors for the paths that must be fast.", output: "Axum · Tokio · WASM processors" },
  { icon: Cpu, title: "RAG Pipeline", text: "pgvector retrieval with reranking and citation grounding, answers your users can trust.", output: "pgvector HNSW · Rerank · Citations" },
  { icon: Box, title: "Three.js Experience", text: "React Three Fiber scenes and shaders that hold 60fps on real devices.", output: "R3F scenes · Shaders · 60fps" },
  { icon: GitBranch, title: "DevOps Setup", text: "Docker builds, CI/CD pipelines and Cloudflare WAF hardening on every release.", output: "Docker · CI/CD · Cloudflare WAF" },
  { icon: TrendingUp, title: "SEO / GEO / AEO", text: "Schema, sitemaps and AI-citation structure baked into every page.", output: "Schema · Sitemaps · AI citations" },
];

export default function ServicesPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Services & Pricing"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        title="Transparent engineering,"
        accentTitle="predictable prices."
        description={
          <>
            Pick a fixed-price base tier, add optional modules in the configurator,
            and get an instant estimate. Every software build includes domain &amp;
            DevOps setup and the{" "}
            <span className="font-semibold text-primary">60-day free maintenance warranty</span>.
          </>
        }
      />

      {/* Pricing tiers */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <PricingTiers />
        </Reveal>
      </section>

      {/* Compose-your-stack: n8n-style node graph */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Compose Your Stack
          </p>
        </Reveal>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
          Every tier, <span className="text-gradient-brand">wired to its modules.</span>
        </h2>
        <Reveal delay={0.15}>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Every tier maps to the modules it needs. See which engineering
            modules your tier includes, then scope the exact combination
            precisely in the calculator further down.
          </p>
        </Reveal>
        <BentoPipeline layout="grid3" stages={SERVICE_MODULE_STAGES} />
      </section>

      {/* Architecture blueprint */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The blueprint behind every build
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            One architecture, four guarantees.
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="mt-8">
          <SystemBlueprintSvg />
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STANDARDS.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.09}>
              <div className="bento-card h-full rounded-2xl p-5">
                <d.icon size={34} />
                <h3 className="mt-4 font-display text-[15px] font-bold text-primary">{d.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Design · Development · DevOps */}
      <section id="design-dev-devops" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Design · Development · DevOps
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Design it. Build it. <span className="text-gradient-brand">Ship it, continuously.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            One studio for the whole lifecycle: interfaces designed around your
            customers, engineered type-safe end to end, and deployed through
            automated pipelines with monitoring, no handoffs between vendors.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <Reveal>
            <div className="bento-card h-full rounded-2xl p-6">
              <Palette size={30} className="text-accent" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-bold text-primary">Website design</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-secondary">
                Conversion-first interfaces with a real design system, this
                very site is the reference build.
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-secondary">
                {["UI/UX research, wireframes & prototypes", "Design systems kept in sync with code", "Accessibility-first: contrast, keyboard, focus states", "Motion with purpose, no decorative noise"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-accent-emerald" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="bento-card h-full rounded-2xl p-6">
              <Code size={30} className="text-accent" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-bold text-primary">Development</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-secondary">
                Production-grade builds, typed from database schema to the last
                React component, owned by you, documented, deployed.
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-secondary">
                {["Next.js / React / TypeScript web apps & SaaS", "Rust APIs, WASM processors & AI/RAG pipelines", "E-commerce & image post-production workflows", "Performance budgets measured, not guessed"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-accent-emerald" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="bento-card h-full rounded-2xl p-6">
              <GitBranch size={30} className="text-accent" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-bold text-primary">DevOps & CI/CD</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-secondary">
                Every push tested and deployed automatically, the same
                pipeline this site runs on today.
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-secondary">
                {["GitHub Actions: lint, types, tests & build gates", "Cloudflare Workers deploys with Hyperdrive to Supabase", "Docker & VPS deployment, SSL and domain setup", "Uptime monitoring & security patching (60-day warranty)"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-accent-emerald" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quote calculator */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="compare-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Compare
          </p>
          <h2 id="compare-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Custom Next.js + Rust SaaS vs no-code builders.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            No-code launches fast, custom code compounds. If people will pay for the product
            itself — accounts, billing, roles, integrations, speed — owning a typed Next.js 16 +
            Rust codebase you fully own beats renting a builder forever.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Reveal>
            <div className="bento-card h-full rounded-2xl p-6 ring-1 ring-accent/25">
              <h3 className="font-display text-base font-bold text-primary">Custom build (RhasanStudio)</h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "You own 100% of the code and infrastructure",
                  "Next.js 16 + Rust: sub-5ms p95 APIs, real scale headroom",
                  "Multi-tenant SaaS, billing, RBAC and custom integrations",
                  "Fixed price from $490, 60-day warranty, no per-seat rent",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                    <Check size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent-emerald" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bento-card h-full rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-primary">No-code builders</h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Fastest path to a throwaway validation page",
                  "Monthly platform and per-seat fees that compound",
                  "Logic, export and performance ceilings hit early",
                  "Migrating away later means rebuilding anyway",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                    <X size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent-rust" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="bento-card flex h-full flex-col rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-primary">The verdict</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                Validate a landing page anywhere. The moment revenue depends on the product,
                custom code pays for itself: own the asset, control the stack, scale past the
                builder&apos;s limits. We scope it fixed-price in 60 seconds.
              </p>
              <a href="#quote" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-primary">
                Scope your custom build
              </a>
            </div>
          </Reveal>
        </div>
      </section>

<section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="remote-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Remote Delivery
          </p>
          <h2 id="remote-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Senior engineering without the $150/hr agency overhead.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            We work as a remote Next.js and AI development partner for teams in the US, Canada, UK,
            Europe, Australia and the GCC — fixed USD pricing, direct access to the lead architect
            (no handoffs to juniors), 100% code ownership, and a 60-day free maintenance warranty
            on every build.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "United States & Canada",
              body: "Remote Next.js agency for US startups — fixed-price SaaS MVPs with async updates across US time zones.",
            },
            {
              title: "United Kingdom & Europe",
              body: "Remote full-stack engineering studio for UK and EU teams, with GDPR-ready development practices and EU-overlapping hours.",
            },
            {
              title: "UAE & Saudi Arabia (GCC)",
              body: "SaaS and AI web development for Dubai and Riyadh teams — e-commerce builds and photo-studio retouching from one partner.",
            },
            {
              title: "Australia",
              body: "Remote web app and AI agency delivery overlapping APAC mornings — the same direct-architect model, USD fixed pricing.",
            },
          ].map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="bento-card h-full rounded-2xl p-5">
                <h3 className="font-display text-base font-bold text-primary">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="delivery-heading">
        <Reveal>
          <div className="bento-card rounded-2xl p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
              / How Delivery Works
            </p>
            <h2 id="delivery-heading" className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-primary">
              North Bengal in person, worldwide by delivery pipeline.
            </h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <p className="text-sm leading-relaxed text-secondary">
                <span className="font-semibold text-primary">In-person (North Bengal):</span> on-site
                consultations in Chirirbandar, Ranirbandar, Parbatipur, Dinajpur Sadar, Fulbari,
                Birampur, Saidpur and Rangpur — BDT invoicing via bKash or bank for local schools,
                clinics and businesses.
              </p>
              <p className="text-sm leading-relaxed text-secondary">
                <span className="font-semibold text-primary">Remote (global):</span> async daily updates,
                calls overlapping US / UK / EU / UAE hours, Stripe USD invoicing, and 100% Git
                repository handover — the direct-architect model, wherever you are.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="quote" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Interactive Quote Calculator
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Scope your project in 60 seconds.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Select a base tier and add-ons, the live estimate and delivery window
            update instantly. Send it when you&apos;re ready and you&apos;ll get a
            fixed-price proposal within 24 hours.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <ScopeCalculator />
        </Reveal>
      </section>
    </div>
  );
}
