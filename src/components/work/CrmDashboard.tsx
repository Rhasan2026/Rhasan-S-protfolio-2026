"use client";

import { useState } from "react";

/**
 * Interactive CRM pipeline demo.
 * Deal cards drag between stages (HTML5 drag-and-drop); each card also has
 * a stage selector so the move works with keyboard/touch. Pipeline totals
 * recalculate from the same state. All companies/values are sample data.
 */
type Stage = "New Lead" | "Contacted" | "Proposal" | "Closed Won";
type Deal = { id: string; company: string; value: number; owner: string; stage: Stage };

const STAGES: Stage[] = ["New Lead", "Contacted", "Proposal", "Closed Won"];

const INITIAL_DEALS: Deal[] = [
  { id: "d1", company: "Northgate Textiles", value: 18000, owner: "AR", stage: "New Lead" },
  { id: "d2", company: "Summit Electronics", value: 24500, owner: "TA", stage: "New Lead" },
  { id: "d3", company: "Delta Garments Ltd", value: 24000, owner: "NI", stage: "Contacted" },
  { id: "d4", company: "Atlas Footwear BD", value: 12750, owner: "AR", stage: "Contacted" },
  { id: "d5", company: "Globex Inc", value: 32500, owner: "TA", stage: "Proposal" },
  { id: "d6", company: "Padma Electronics", value: 41000, owner: "RH", stage: "Proposal" },
  { id: "d7", company: "Initech", value: 65000, owner: "RH", stage: "Closed Won" },
  { id: "d8", company: "Acme Corp", value: 48000, owner: "NI", stage: "Closed Won" },
];

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function CrmDashboard() {
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<Stage | null>(null);

  const move = (id: string, stage: Stage) =>
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)));

  const totalPipeline = deals
    .filter((d) => d.stage !== "Closed Won")
    .reduce((sum, d) => sum + d.value, 0);
  const won = deals.filter((d) => d.stage === "Closed Won").reduce((sum, d) => sum + d.value, 0);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] text-secondary">
        <span>
          Open pipeline <strong className="text-accent">{money(totalPipeline)}</strong>
        </span>
        <span aria-live="polite">
          Closed won <strong className="text-accent-emerald">{money(won)}</strong>
        </span>
        <button
          type="button"
          onClick={() => setDeals(INITIAL_DEALS)}
          className="rounded-full border border-border-subtle px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest text-secondary uppercase transition-colors hover:border-accent hover:text-accent"
        >
          Reset demo
        </button>
        <span className="text-muted">Drag a card, or use its stage selector</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((stage) => {
          const columnDeals = deals.filter((d) => d.stage === stage);
          const columnTotal = columnDeals.reduce((sum, d) => sum + d.value, 0);
          return (
            <div
              key={stage}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverStage(stage);
              }}
              onDragLeave={() => setDragOverStage((s) => (s === stage ? null : s))}
              onDrop={(e) => {
                e.preventDefault();
                if (dragId) move(dragId, stage);
                setDragId(null);
                setDragOverStage(null);
              }}
              className={`bento-card min-h-[180px] rounded-2xl p-4 transition-colors ${
                dragOverStage === stage ? "border-accent/60 bg-accent/[0.06]" : ""
              }`}
              aria-label={`${stage} column, ${columnDeals.length} deals`}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-bold tracking-widest text-muted uppercase">{stage}</h3>
                <span className="rounded-full bg-primary/[0.06] px-2 py-0.5 font-mono text-[10px] text-secondary">
                  {columnDeals.length} · {money(columnTotal)}
                </span>
              </div>
              <ul className="space-y-2.5">
                {columnDeals.map((deal) => (
                  <li
                    key={deal.id}
                    draggable
                    onDragStart={(e) => {
                      setDragId(deal.id);
                      e.dataTransfer.effectAllowed = "move";
                    }}
                    onDragEnd={() => {
                      setDragId(null);
                      setDragOverStage(null);
                    }}
                    className={`cursor-grab rounded-xl border border-border-subtle bg-elevated/60 p-3 transition-opacity hover:border-accent/40 active:cursor-grabbing ${
                      dragId === deal.id ? "opacity-40" : ""
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-primary">{deal.company}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[12px] font-bold text-accent">{money(deal.value)}</span>
                      <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 font-mono text-[9px] font-bold text-accent">
                        {deal.owner}
                      </span>
                    </div>
                    <label className="mt-2.5 block">
                      <span className="sr-only">Move {deal.company} to stage</span>
                      <select
                        value={deal.stage}
                        onChange={(e) => move(deal.id, e.target.value as Stage)}
                        className="w-full rounded-lg border border-border-subtle bg-card px-2 py-1.5 font-mono text-[11px] text-secondary outline-none focus:border-accent"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                  </li>
                ))}
                {columnDeals.length === 0 && (
                  <li className="rounded-xl border border-dashed border-border-subtle px-3 py-6 text-center font-mono text-[11px] text-muted">
                    DROP DEALS HERE
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
