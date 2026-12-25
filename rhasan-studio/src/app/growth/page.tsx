import type { Metadata } from "next";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import { SeoGrowthIcon } from "@/components/brand/ServiceIcons";
import { Check, ArrowUpRight, Gauge, Bot, MessageSquareQuote } from "lucide-react";
import SearchVisibilityBento from "@/components/flow/SearchVisibilityBento";

export const metadata: Metadata = {
  title: "SEO, GEO & AEO Search Dominance — from $299",
  description:
    "Three-layer search visibility: technical & programmatic SEO (99+ Core Web Vitals), Generative Engine Optimization to get cited by ChatGPT, Gemini & Perplexity, and Answer Engine Optimization with FAQ/HowTo JSON-LD. Packages from $299 to $950.",
  alternates: { canonical: "/growth" },
  openGraph: {
    title: "RhasanStudio Growth — SEO, GEO & AEO Search Dominance",
    description:
      "Rank in Google and get cited by AI search engines. Packages from $299 to $950.",
    url: "/growth",
  },
};

const LAYERS = [
  {
    icon: Gauge,
    title: "1 · Technical & Programmatic SEO",
    accent: "text-accent",
    border: "hover:border-accent/50",
    text: "Sub-second Core Web Vitals (99+), SSR/ISR architecture, dynamic XML sitemaps, canonical hygiene and automated long-tail landing pages generated from your database — 1,000+ indexable pages with unique value.",
    tags: ["Core Web Vitals 99+", "Dynamic Sitemaps", "1,000+ Programmatic Pages", "SSR/ISR"],
  },
  {
    icon: Bot,
    title: "2 · GEO — Generative Engine Optimization",
    accent: "text-accent-indigo",
    border: "hover:border-accent-indigo/50",
    text: "Entity grounding, structured citations and authoritative schema content engineered so ChatGPT, Perplexity, Gemini and Claude recommend your brand when they synthesize answers about your category.",
    tags: ["Entity Grounding", "AI Citations", "GPTBot & ClaudeBot Access", "Brand Mentions"],
  },
  {
    icon: MessageSquareQuote,
    title: "3 · AEO — Answer Engine Optimization",
    accent: "text-accent-emerald",
    border: "hover:border-accent-emerald/50",
    text: "FAQPage, HowTo and SoftwareApplication JSON-LD schemas designed to capture Google Featured Snippets, People Also Ask boxes and voice search answers — direct question-and-answer formatting that engines quote verbatim.",
    tags: ["FAQPage Schema", "Featured Snippets", "Voice Search", "People Also Ask"],
  },
];

const PACKAGES = [
  {
    name: "Technical Foundation",
    price: "$299",
    ideal: "New sites & recent builds",
    features: [
      "Full technical SEO audit & fix list",
      "Metadata, canonical & OG cards per route",
      "robots.txt + dynamic sitemap.xml",
      "AI crawler access (GPTBot, ClaudeBot, PerplexityBot)",
      "Core Web Vitals tuning to 99+",
    ],
  },
  {
    name: "Growth Engine",
    price: "$549",
    ideal: "Sites chasing rankings",
    featured: true,
    features: [
      "Everything in Technical Foundation",
      "FAQPage + HowTo + Service JSON-LD schema",
      "10 answer-engineered landing pages",
      "Entity grounding across profiles & citations",
      "Monthly GEO citation report (AI engines)",
    ],
  },
  {
    name: "Total Dominance",
    price: "$950",
    ideal: "Competitive categories",
    features: [
      "Everything in Growth Engine",
      "Programmatic SEO rollout (250+ pages)",
      "Featured-snippet & PAA capture strategy",
      "Answer-format content for 30 money questions",
      "90-day ranking + citation roadmap",
    ],
  },
];

const FAQ = [
  {
    q: "What is GEO (Generative Engine Optimization)?",
    a: "GEO is the practice of making your brand and content citable by AI answer engines like ChatGPT, Gemini, Perplexity and Claude. It combines entity grounding, structured data, consistent cross-web facts and extractable answer-formatted content so generative engines quote and recommend you in synthesized answers.",
  },
  {
    q: "How is AEO different from traditional SEO?",
    a: "SEO ranks your whole page in a list of links. AEO (Answer Engine Optimization) targets direct answer surfaces — Google Featured Snippets, People Also Ask and voice assistants — by structuring content as precise question-and-answer pairs with matching schema markup, so the engine can lift your answer verbatim.",
  },
  {
    q: "How long before results appear?",
    a: "Technical fixes and schema land within 2–3 weeks. Google ranking movement typically shows in 4–12 weeks depending on competition. GEO citations in AI engines build over 3–8 weeks as crawlers re-index your grounded entities.",
  },
  {
    q: "Do the growth packages include the 60-day maintenance warranty?",
    a: "Yes — every growth package includes 60 days of free maintenance on all changes we ship: schema updates, page builds and technical fixes, so your search foundation stays healthy after handover.",
  },
];

export default function GrowthPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Growth — SEO · GEO · AEO"
        title="Be found in Google."
        accentTitle="Be cited by AI."
        description="In 2026, buyers ask ChatGPT and Perplexity before they search Google. Winning means dominating all three layers of search visibility — and it starts with engineering, not content mills."
        badges={<SeoGrowthIcon size={48} />}
      />

      {/* Three layers */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {LAYERS.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.1} y={20} blur={12}>
              <article className={`bento-card h-full rounded-2xl p-6 spotlight-card group relative overflow-hidden ${l.border}`}>
                <l.icon size={30} strokeWidth={1.75} className={l.accent} />
                <h2 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {l.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">{l.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {l.tags.map((t) => (
                    <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visibility funnel — n8n-style node graph */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Visibility Funnel, Live
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Signals in. <span className="text-gradient-brand">Surfaces out.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Everything we engineer on the left feeds the three optimization
            layers, which pay out on the search surfaces that actually convert.
            Drag nodes to rearrange the funnel or wire your own paths.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <SearchVisibilityBento />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            INTERACTIVE FUNNEL · DRAG NODES · WIRE SIGNALS TO SURFACES
          </p>
        </Reveal>
      </section>

      {/* Packages */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Growth packages — <span className="font-mono text-2xl">$299 – $950</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <article
                className={`bento-card relative flex h-full flex-col rounded-2xl p-6 spotlight-card group relative overflow-hidden ${
                  p.featured ? "ring-1 ring-accent/50" : ""
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-2.5 right-5 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-bold text-obsidian">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="font-display text-lg font-bold text-primary">{p.name}</h3>
                <p className="mt-1 font-mono text-3xl font-bold text-accent">{p.price}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">IDEAL FOR · {p.ideal}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-secondary">
                      <Check size={16} strokeWidth={2.2} className="mt-0.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/services#quote"
                  className="mt-6 inline-flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-accent/50 group"
                >
                  Start with this package
                  <ArrowUpRight size={15} strokeWidth={2.2} className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ (answer-engine optimized) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Frequently asked questions
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-secondary">
            Structured answers, exactly how answer engines like them.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-3 lg:grid-cols-2">
          {FAQ.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.08} y={20} blur={10}>
              <details className="bento-card group rounded-2xl p-5 spotlight-card group relative overflow-hidden [&_summary]:cursor-pointer">
                <summary className="flex list-none items-center justify-between gap-3 font-display text-[15px] font-bold text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="shrink-0 font-mono text-lg leading-none text-accent transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      {/* Premium CTA */}
      <section className="mt-16 text-center">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent mb-4">
            / Own the search surface
          </p>
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary mb-6">
            Rank in Google. Get cited by AI.
          </h3>
          <p className="text-body mb-8 max-w-2xl mx-auto">
            SEO, GEO & AEO packages from $299 — answer-engine ready from day one.
          </p>
          <a
            href="/services#quote"
            className="btn-premium inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
          >
            Start Your Package →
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
    </div>
  );
}
