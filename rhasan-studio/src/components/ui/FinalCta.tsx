import { Reveal } from "@/components/dynamic/DynamicLayouts";

/**
 * FinalCta — the closing conversion band used on every content page.
 *
 * Every long page (blog post, solution, dashboard, free-tools, growth) ends
 * the same way: a short trust line, a primary action into the quote
 * calculator and a secondary action into the studio. Keeping one component
 * keeps the CTA label, endpoint and micro-trust copy identical across the
 * site — a client can only remember one next step.
 */
export default function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal y={20} blur={14}>
        <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-card via-elevated to-card p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative flex flex-col items-center text-center">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
              / Ready to build?
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl">
              Scope your project in 60 seconds.
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-secondary">
              Fixed prices, 60-day maintenance warranty, and a proposal within
              24 hours. No retainers, no surprises.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/services#quote"
                className="btn-premium inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
              >
                Scope your project →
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
              <a
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-8 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-accent/50 hover:text-accent"
              >
                Explore the studio
              </a>
            </div>
            <p className="mt-6 font-mono text-[11px] text-muted">
              Fixed price · 60-day maintenance · 24h proposal
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}