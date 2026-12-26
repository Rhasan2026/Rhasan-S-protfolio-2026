import type { LucideIcon } from "lucide-react";
import { Reveal, SectionShell } from "@/components/dynamic/DynamicLayouts";

/**
 * Zero-dependency bento pipeline/grid renderer.
 *
 * Replaces the former XYFlow canvases site-wide (home delivery pipeline,
 * services stack, studio retouch line, growth funnel, free-tools network,
 * about skills graph): the same stage/group content, rendered as numbered
 * bento cards that cannot overlap, clip, or break at any viewport.
 * Card widths vary by layout (wide/full stages) so the grid reads as a
 * pipeline, not identical boxes.
 */
export type BentoStage = {
  icon: LucideIcon;
  title: string;
  text: string;
  output?: string;
  /** Chip list (skill/tool members), rendered below the text. */
  points?: string[];
  /** Span 2 columns on large screens (3 cols on lg, 4 cols on pipeline4). */
  wide?: boolean;
  /** Span the full row on large screens. */
  full?: boolean;
  /** Wrap the card in a link (e.g. free-tools cards anchor to sections). */
  href?: string;
};

type BentoPipelineProps = {
  stages: BentoStage[];
  layout?: "pipeline4" | "grid3" | "grid2";
  /** When set, the component renders its own SectionShell heading block. */
  heading?: {
    eyebrow: string;
    title: string;
    accentTitle?: string;
    description?: string;
  };
};

const GRID_CLASS: Record<NonNullable<BentoPipelineProps["layout"]>, string> = {
  pipeline4: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
  grid3: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
  grid2: "grid gap-4 sm:grid-cols-2",
};

function spanClass(stage: BentoStage, layout: NonNullable<BentoPipelineProps["layout"]>): string | undefined {
  if (stage.full) {
    return layout === "pipeline4" ? "lg:col-span-4 sm:col-span-2" : layout === "grid3" ? "lg:col-span-3 sm:col-span-2" : "sm:col-span-2";
  }
  if (stage.wide) {
    return layout === "grid2" ? undefined : "lg:col-span-2";
  }
  return undefined;
}

function StageCard({ stage }: { stage: BentoStage }) {
  const Icon = stage.icon;
  const body = (
    <>
      <div className="flex items-start justify-between">
        <Icon size={26} strokeWidth={1.75} className="text-accent" aria-hidden />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-primary">{stage.title}</h3>
      <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-secondary">{stage.text}</p>
      {stage.points && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${stage.title} includes`}>
          {stage.points.map((point) => (
            <li
              key={point}
              className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary"
            >
              {point}
            </li>
          ))}
        </ul>
      )}
      {stage.output && (
        <p className="mt-4 border-t border-border-subtle pt-3 font-mono text-[10px] font-bold tracking-[0.18em] text-muted uppercase">
          {stage.output}
        </p>
      )}
    </>
  );
  const cardClass = "bento-card flex h-full flex-col rounded-2xl p-5 sm:p-6";
  return stage.href ? (
    <a href={stage.href} className={`${cardClass} transition-colors hover:border-accent/50 block`}>
      {body}
    </a>
  ) : (
    <article className={cardClass}>{body}</article>
  );
}

export default function BentoPipeline({ stages, layout = "grid3", heading }: BentoPipelineProps) {
  const grid = (
    <div className={GRID_CLASS[layout]}>
      {stages.map((stage, i) => (
        <Reveal key={stage.title} delay={i * 0.07} className={`${spanClass(stage, layout)} h-full`}>
          <StageCard stage={stage} />
        </Reveal>
      ))}
    </div>
  );

  if (!heading) return grid;

  return (
    <SectionShell
      className="overflow-hidden"
      eyebrow={heading.eyebrow}
      title={heading.title}
      accentTitle={heading.accentTitle}
      description={heading.description}
    >
      {grid}
    </SectionShell>
  );
}
