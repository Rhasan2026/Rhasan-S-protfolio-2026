import { Compass, Palette, Code, Plug, ShieldCheck, Rocket } from "lucide-react";
import { Reveal, SectionShell } from "@/components/dynamic/DynamicLayouts";

/**
 * Delivery pipeline as a bento grid (zero-dependency).
 * Replaces the former XYFlow canvas on the home page: same six stages and
 * copy, rendered as numbered cards that cannot overlap, clip or break on
 * mobile. Card widths vary by stage weight (Discover and Ship span double)
 * so the grid reads as a pipeline, not six identical boxes.
 */
const STAGES = [
  {
    n: "01",
    icon: Compass,
    title: "Discover",
    text: "Goals, users and constraints mapped in a working session before anything is designed. You get a fixed-price proposal within 24 hours of scoping.",
    output: "Brief + success metrics",
    wide: true,
  },
  {
    n: "02",
    icon: Palette,
    title: "Design",
    text: "Wireframes to a design system in code, accessibility-first from the first component.",
    output: "UI kit + prototype",
    wide: false,
  },
  {
    n: "03",
    icon: Code,
    title: "Build",
    text: "Next.js, React and Rust built type-safe end to end, from Prisma schema to interface.",
    output: "Working software",
    wide: false,
  },
  {
    n: "04",
    icon: Plug,
    title: "Integrate",
    text: "AI/RAG pipelines, payments, analytics and third-party APIs wired in and observable.",
    output: "Connected systems",
    wide: false,
  },
  {
    n: "05",
    icon: ShieldCheck,
    title: "Quality gate",
    text: "Automated tests, accessibility and performance budgets must pass before anything ships. No exceptions, no manual heroics.",
    output: "Green pipeline",
    wide: false,
  },
  {
    n: "06",
    icon: Rocket,
    title: "Ship & grow",
    text: "Deployed through CI/CD to Cloudflare with monitoring and uptime checks, then maintained free for 60 days while SEO/GEO/AEO compounds. The same pipeline this website runs on, on every push.",
    output: "Live + monitored",
    wide: true,
  },
];

export default function DeliveryPipelineBento() {
  return (
    <SectionShell
      eyebrow="/ Delivery Pipeline"
      title="One brief in. One"
      accentTitle="maintained launch out."
      description={
        <>
          From first call to launch day and beyond, every project travels the
          same six-stage line. No account managers, no handoffs: you work
          directly with the person building it. Here is exactly what happens
          to your brief.
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((stage, i) => (
          <Reveal
            key={stage.n}
            delay={i * 0.07}
            className={stage.wide ? "sm:col-span-2" : undefined}
          >
            <article className="bento-card flex h-full flex-col rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <stage.icon size={26} strokeWidth={1.75} className="text-accent" aria-hidden />
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-muted">
                  {stage.n}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em]">
                {stage.title}
              </h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-secondary">
                {stage.text}
              </p>
              <p className="mt-4 border-t border-border-subtle pt-3 font-mono text-[10px] font-bold tracking-[0.18em] text-muted uppercase">
                Output · {stage.output}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-[11px] text-muted">
        EVERY STAGE GATED · TESTS ON EVERY PUSH · YOU TALK TO THE ARCHITECT DIRECTLY
      </p>
    </SectionShell>
  );
}
