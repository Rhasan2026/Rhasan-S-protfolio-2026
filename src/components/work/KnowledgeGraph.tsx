"use client";

import { useState } from "react";

type Group = {
  id: string;
  title: string;
  angle: number;
  color: string;
  detail: string;
  skills: string[];
};

const GROUPS: Group[] = [
  {
    id: "frontend",
    title: "Frontend & 3D",
    angle: -90,
    color: "#06B6D4",
    detail: "Interfaces and interactive scenes customers actually enjoy using, built accessibility-first.",
    skills: ["Next.js 16", "Three.js / R3F"],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    angle: 0,
    color: "#6366F1",
    detail: "Fast, typed services from API design to real-time events: concept to production.",
    skills: ["Rust + Axum", "Python FastAPI"],
  },
  {
    id: "database-ai",
    title: "Database & AI",
    angle: 90,
    color: "#10B981",
    detail: "Data modeling, retrieval and grounded AI answers your users can trust.",
    skills: ["PostgreSQL + pgvector", "RAG Pipelines"],
  },
  {
    id: "devops",
    title: "DevOps & Search",
    angle: 180,
    color: "#F97316",
    detail: "Pipelines, infrastructure and being found: from first commit to monitored production.",
    skills: ["Docker + CI/CD", "SEO / GEO / AEO"],
  },
];

/**
 * Interactive knowledge graph (zero-dependency SVG).
 * Center: Rakibul Hasan (Rhasan@dev). Mid ring: capability groups.
 * Outer ring: concrete skills. Selecting a group highlights its edges
 * and swaps the detail panel below. Demo/proof content only.
 */
export default function KnowledgeGraph() {
  const [activeId, setActiveId] = useState(GROUPS[0].id);
  const active = GROUPS.find((g) => g.id === activeId) ?? GROUPS[0];

  const cx = 400;
  const cy = 220;
  const groupR = 118;
  const leafR = 172;
  const pos = (angleDeg: number, radius: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  return (
    <div className="bento-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-primary">Capability map</h3>
          <p className="text-xs text-muted">Select a discipline to inspect its stack</p>
        </div>
        <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
          Live demo
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Select a discipline">
        {GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            aria-pressed={activeId === group.id}
            onClick={() => setActiveId(group.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[11px] font-bold tracking-widest uppercase transition-colors ${
              activeId === group.id
                ? "border-accent bg-accent-solid text-obsidian"
                : "border-border-subtle text-secondary hover:border-accent hover:text-accent"
            }`}
          >
            <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: group.color }} />
            {group.title}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 800 440" className="mt-2 h-auto w-full" role="group" aria-label="Knowledge graph of Rakibul Hasan skills">
        {GROUPS.map((group) => {
          const gp = pos(group.angle, groupR);
          const isActive = group.id === activeId;
          return (
            <line
              key={`edge-${group.id}`}
              x1={cx}
              y1={cy}
              x2={gp.x}
              y2={gp.y}
              stroke={group.color}
              strokeOpacity={isActive ? 0.85 : 0.25}
              strokeWidth={isActive ? 2.5 : 1.25}
            />
          );
        })}
        {GROUPS.map((group) =>
          group.skills.map((skill, i) => {
            const leafAngle = group.angle + (i === 0 ? -24 : 24);
            const lp = pos(leafAngle, leafR);
            const gp = pos(group.angle, groupR);
            const isActive = group.id === activeId;
            return (
              <g key={skill}>
                <line x1={gp.x} y1={gp.y} x2={lp.x} y2={lp.y} stroke={group.color} strokeOpacity={isActive ? 0.7 : 0.2} strokeWidth="1.25" />
                <circle cx={lp.x} cy={lp.y} r="4" fill={group.color} fillOpacity={isActive ? 1 : 0.45} />
                <text x={lp.x} y={lp.y - 12} textAnchor="middle" className={`font-mono text-[11px] font-bold ${isActive ? "fill-primary" : "fill-muted"}`}>
                  {skill}
                </text>
              </g>
            );
          }),
        )}
        {/* Center node */}
        <circle cx={cx} cy={cy} r="46" className="fill-card" stroke="#06B6D4" strokeWidth="2" />
        <text x={cx} y={cy - 4} textAnchor="middle" className="fill-primary font-display text-[15px] font-extrabold">
          Rakibul Hasan
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle" className="fill-accent font-mono text-[11px] font-bold">
          Rhasan@dev
        </text>
        {/* Group nodes */}
        {GROUPS.map((group) => {
          const gp = pos(group.angle, groupR);
          const isActive = group.id === activeId;
          return (
            <g
              key={group.id}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={`${group.title}: ${group.skills.join(", ")}`}
              className="cursor-pointer outline-none"
              onClick={() => setActiveId(group.id)}
              onMouseEnter={() => setActiveId(group.id)}
              onFocus={() => setActiveId(group.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveId(group.id);
                }
              }}
            >
              <circle cx={gp.x} cy={gp.y} r={isActive ? 34 : 30} className="fill-card" stroke={group.color} strokeWidth={isActive ? 2.5 : 1.5} />
              <text x={gp.x} y={gp.y + 4} textAnchor="middle" className="fill-primary font-display text-[11px] font-bold">
                {group.title.split(" ")[0]}
              </text>
              <title>{`${group.title}: ${group.skills.join(", ")}`}</title>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 rounded-xl border border-border-subtle bg-elevated/60 p-4 sm:p-5" role="status" aria-live="polite">
        <p className="flex flex-wrap items-center gap-2 font-display text-base font-bold">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: active.color }} aria-hidden />
          {active.title}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-secondary">{active.detail}</p>
        <p className="mt-3 font-mono text-[11px] tracking-widest text-muted uppercase">
          Stack · {active.skills.join("  ·  ")}
        </p>
      </div>
    </div>
  );
}
