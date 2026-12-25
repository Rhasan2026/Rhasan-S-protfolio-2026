import type { Metadata } from "next";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import PricingTiers from "@/components/pricing/PricingTiers";
import ScopeCalculator from "@/components/pricing/ScopeCalculator";
import SystemBlueprintSvg from "@/components/architecture/SystemBlueprintSvg";
import ServiceStackBento from "@/components/flow/ServiceStackBento";
import { RustSystemsIcon, ReaEngineIcon, FullStackIcon, RagPipelineIcon } from "@/components/brand/ServiceIcons";

export const metadata: Metadata = {
  title: "Services & Quote Calculator — Software from $650 to $20,000",
  description:
    "Full-stack Next.js web apps, Rust & REA high-speed backends, AI/RAG SaaS, Three.js 3D experiences, DevOps and programmatic SEO. Transparent fixed prices from $650 to $20,000 with a 60-day free maintenance warranty.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "RhasanStudio Services — Software Engineering $650–$20,000",
    description:
      "Four fixed-price tiers plus an interactive scope calculator. 2 months free maintenance on every build.",
    url: "/services",
  },
};

const DELIVERY_STANDARDS = [
  {
    icon: RustSystemsIcon,
    title: "Rust & WASM engineering",
    text: "Axum/Tokio microservices and WebAssembly image & data processors — memory-safe and blazing fast.",
  },
  {
    icon: ReaEngineIcon,
    title: "REA real-time agents",
    text: "Event bus architecture with recommendation engine agents and live WebSocket telemetry.",
  },
  {
    icon: FullStackIcon,
    title: "Type-safe end to end",
    text: "From the Prisma schema to the React 19 component tree, one type system — no drift, no surprises.",
  },
  {
    icon: RagPipelineIcon,
    title: "AI done properly",
    text: "Hybrid pgvector retrieval, reranking and citation grounding — answers your users can trust.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Services & Pricing"
        title="Transparent engineering,"
        accentTitle="fixed prices."
        description={
          <>
            Pick a tier, add optional modules, and get an instant estimate — every
            software build includes domain &amp; DevOps setup options and the{" "}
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

      {/* Compose-your-stack — n8n-style node graph */}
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
            The graph below is live: drag any node to rearrange it, or grab a
            wire from a price tier&apos;s dot and drop it onto any engineering
            module to sketch the exact stack you&apos;d get. Then scope it
            precisely in the calculator further down.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <ServiceStackBento />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            INTERACTIVE GRAPH · DRAG NODES · WIRE TIERS TO MODULES
          </p>
        </Reveal>
      </section>

      {/* Architecture blueprint */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal y={20} blur={14}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The blueprint behind every build
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            One architecture, four guarantees.
          </h2>
        </Reveal>
        <Reveal delay={0.15} y={16} blur={8} className="mt-8">
          <SystemBlueprintSvg />
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STANDARDS.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.09}>
              <div
                className="bento-card h-full rounded-2xl p-5 spotlight-card group relative overflow-hidden"
              >
                <d.icon size={34} />
                <h3 className="mt-4 font-display text-[15px] font-bold text-primary">{d.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quote calculator */}
      <section id="quote" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Interactive Quote Calculator
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Scope your project in 60 seconds.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Select a base tier and add-ons — the live estimate and delivery window
            update instantly. Send it when you&apos;re ready and you&apos;ll get a
            fixed-price proposal within 24 hours.
          </p>
        </Reveal>
        <Reveal delay={0.2} y={16} blur={8} className="mt-10">
          <ScopeCalculator />
        </Reveal>

        {/* Premium CTA */}
        <section className="mt-16 text-center">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent mb-4">
              / Ready to build?
            </p>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary mb-6">
              Fixed prices, zero surprises
            </h3>
            <p className="text-body mb-8 max-w-2xl mx-auto">
              From $650 to $20,000 — transparent estimates in 60 seconds.
            </p>
            <a
              href="#quote"
              className="btn-premium inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
            >
              Start Configuration →
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>
        </section>
      </section>
    </div>
  );
}
