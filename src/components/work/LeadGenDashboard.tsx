"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";

/**
 * Interactive B2B lead-generation demo.
 * Filter chips narrow the ranked account list for real; selecting an
 * account swaps the AI summary panel (grounded in that lead's source
 * signals). All accounts and scores are labelled sample demo data.
 */
type Lead = {
  id: string;
  company: string;
  sector: string;
  score: number;
  source: string;
  signal: string;
  summary: string;
  sources: string[];
  nextAction: string;
};

const LEADS: Lead[] = [
  {
    id: "northgate",
    company: "Northgate Textiles",
    sector: "Garments exporter, Gazipur",
    score: 92,
    source: "Website visits ×6",
    signal: "Pricing page, 2h ago",
    summary:
      "Northgate Textiles visited pricing six times in two days and downloaded the RAG playbook. Budget signals look strong: recommend a same-day introduction call with the exported-catalog use case.",
    sources: ["CRM notes", "Website visits", "E-book download", "Quote request"],
    nextAction: "Call today: lead with the catalog pipeline case study",
  },
  {
    id: "atlas",
    company: "Atlas Footwear BD",
    sector: "Footwear manufacturer, Dhaka",
    score: 87,
    source: "E-book download",
    signal: "Requested a quote, 1d ago",
    summary:
      "Atlas Footwear BD downloaded the SEO/GEO playbook and requested a quote the same day. Their catalog output looks like the studio's white-background workflow, so lead with a free 3-image trial.",
    sources: ["E-book download", "Quote request", "CRM notes"],
    nextAction: "Offer the free 3-image trial within 4 working hours",
  },
  {
    id: "summit",
    company: "Summit Electronics",
    sector: "Consumer electronics, Chattogram",
    score: 78,
    source: "AI image tool",
    signal: "Exported 14 images, 3d ago",
    summary:
      "Summit Electronics exported 14 generated product images in one session, which suggests an active catalog refresh. Suggest a batch retouching workflow with volume pricing.",
    sources: ["AI image tool", "Website visits"],
    nextAction: "Send the batch pricing sheet with a sample retouch",
  },
  {
    id: "padma",
    company: "Padma Electronics",
    sector: "Appliance distributor, Khulna",
    score: 71,
    source: "Web search",
    signal: "Read the growth guide, 5d ago",
    summary:
      "Padma Electronics found the studio through the growth guide and read two SEO pages end to end. Intent is real but early: nurture with the free compressor tool and a check-in next week.",
    sources: ["Web search", "Growth guide"],
    nextAction: "Nurture: send the image compressor + check in next week",
  },
];

const FILTERS = [
  { id: "all", label: "All leads" },
  { id: "hot", label: "Hot (85+)" },
  { id: "warm", label: "Warm (70+)" },
] as const;
type FilterId = (typeof FILTERS)[number]["id"];

export default function LeadGenDashboard() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selectedId, setSelectedId] = useState(LEADS[0].id);

  const visible = useMemo(
    () =>
      LEADS.filter((lead) =>
        filter === "all" ? true : filter === "hot" ? lead.score >= 85 : lead.score >= 70,
      ),
    [filter],
  );
  const selected = LEADS.find((l) => l.id === selectedId) ?? LEADS[0];
  const scoreClass = (score: number) =>
    score >= 85
      ? "bg-accent-emerald/15 text-accent-emerald"
      : score >= 70
        ? "bg-accent/15 text-accent"
        : "bg-primary/[0.06] text-secondary";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="bento-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-4 sm:px-6">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-primary">
            <TrendingUp size={16} strokeWidth={2} className="text-accent" /> Hot accounts this week
          </h3>
          <div role="group" className="flex flex-wrap gap-1.5" aria-label="Filter leads by intent score">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                  filter === f.id
                    ? "border-accent bg-accent-solid text-obsidian"
                    : "border-border-subtle text-secondary hover:border-accent hover:text-accent"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <p className="border-b border-border-subtle/60 px-5 py-2.5 font-mono text-[11px] tracking-widest text-muted uppercase sm:px-6">
          Showing {visible.length} of {LEADS.length} accounts
        </p>
        <ul className="divide-y divide-border-subtle/60">
          {visible.map((lead) => (
            <li key={lead.id}>
              <button
                type="button"
                aria-pressed={selected.id === lead.id}
                onClick={() => setSelectedId(lead.id)}
                className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                  selected.id === lead.id ? "bg-accent/[0.07]" : "hover:bg-primary/[0.04]"
                }`}
              >
                <span aria-hidden className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold ${scoreClass(lead.score)}`}>
                  {lead.score}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-primary">{lead.company}</span>
                  <span className="block truncate text-xs text-muted">{lead.sector}</span>
                </span>
                <span className="hidden text-right sm:block">
                  <span className="block text-xs text-secondary">{lead.source}</span>
                  <span className="block font-mono text-[11px] text-accent">{lead.signal}</span>
                </span>
              </button>
            </li>
          ))}
          {visible.length === 0 && (
            <li className="px-5 py-8 text-center text-sm text-muted sm:px-6">
              No sample leads in this band yet. Try another filter.
            </li>
          )}
        </ul>
      </div>

      <div className="bento-card flex h-full flex-col rounded-2xl p-6" role="status" aria-live="polite">
        <p className="font-mono text-[11px] font-bold tracking-widest text-accent uppercase">AI account summary</p>
        <p className="mt-3 font-display text-lg font-bold">{selected.company}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-secondary">{selected.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Summary sources">
          {selected.sources.map((source) => (
            <li key={source} className="rounded-lg border border-border-subtle bg-elevated px-2 py-1 font-mono text-[11px] text-secondary">
              {source}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-border-subtle pt-4 text-sm">
          <span className="font-semibold text-primary">Recommended next action: </span>
          <span className="text-secondary">{selected.nextAction}</span>
        </p>
        <p className="mt-auto pt-4 font-mono text-[11px] text-muted">
          Grounded in CRM data · Human approves outreach
        </p>
      </div>
    </div>
  );
}
