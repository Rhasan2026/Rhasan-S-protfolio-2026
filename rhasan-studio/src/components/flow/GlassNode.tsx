"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type GlassNodeData = {
  label: string;
  sub?: string;
  badge?: string;
  chip?: string;
  icon?: LucideIcon;
  accent?: "accent" | "accent-indigo" | "accent-rust" | "accent-emerald" | "muted";
  handles?: {
    source?: boolean;
    target?: boolean;
    position?: Position;
    sourcePosition?: Position;
  };
  [key: string]: unknown;
};

const ACCENT_MAP: Record<string, { text: string; border: string; glow: string; dot: string }> = {
  accent: {
    text: "text-accent",
    border: "border-accent/35",
    glow: "hover:shadow-[0_0_24px_-8px_rgba(6,182,212,0.55)]",
    dot: "bg-accent",
  },
  "accent-indigo": {
    text: "text-accent-indigo",
    border: "border-accent-indigo/35",
    glow: "hover:shadow-[0_0_24px_-8px_rgba(99,102,241,0.55)]",
    dot: "bg-accent-indigo",
  },
  "accent-rust": {
    text: "text-accent-rust",
    border: "border-accent-rust/35",
    glow: "hover:shadow-[0_0_24px_-8px_rgba(249,115,22,0.55)]",
    dot: "bg-accent-rust",
  },
  "accent-emerald": {
    text: "text-accent-emerald",
    border: "border-accent-emerald/35",
    glow: "hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.55)]",
    dot: "bg-accent-emerald",
  },
  muted: {
    text: "text-secondary",
    border: "border-border-subtle",
    glow: "hover:shadow-[0_0_24px_-8px_rgba(6,182,212,0.35)]",
    dot: "bg-accent",
  },
};

/**
 * Shared glassmorphic flow node — the visual language for every
 * n8n-like node on the site. Handles glow on hover like connector dots.
 */
export function GlassNode({ data }: NodeProps) {
  const d = data as GlassNodeData;
  const accent = ACCENT_MAP[d.accent ?? "accent"];
  const Icon = d.icon;
  const handles = d.handles ?? {};

  return (
    <div
      className={`group relative w-[190px] rounded-2xl border ${accent.border} ${accent.glow} bg-card/95 p-3.5 backdrop-blur-md transition-all duration-300 hover:z-10 hover:scale-[1.03]`}
    >
      {(handles.target ?? false) && (
        <Handle
          type="target"
          position={handles.sourcePosition ?? Position.Top}
          className="!h-3 !w-3 !border-2 !border-obsidian hover:scale-125"
          style={{ background: "#06b6d4" }}
        />
      )}

      <div className="flex items-start gap-2.5">
        {Icon && <Icon size={22} strokeWidth={1.6} className={`shrink-0 ${accent.text}`} />}
        <div className="min-w-0">
          <p className="truncate text-[13px] font-bold leading-tight text-primary">{d.label}</p>
          {d.sub && (
            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-secondary">{d.sub}</p>
          )}
          {d.chip && (
            <p className={`mt-1.5 inline-block rounded-md border border-border-subtle bg-elevated px-1.5 py-0.5 font-mono text-[10px] ${accent.text}`}>
              {d.chip}
            </p>
          )}
        </div>
      </div>

      {d.badge && (
        <motion.span
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute -top-2 right-3 rounded-full border border-border-subtle bg-elevated px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${accent.text}`}
        >
          {d.badge}
        </motion.span>
      )}

      {(handles.source ?? false) && (
        <Handle
          type="source"
          position={handles.position ?? Position.Bottom}
          className="!h-3 !w-3 !border-2 !border-obsidian hover:scale-125"
          style={{ background: "#06b6d4" }}
        />
      )}
    </div>
  );
}

export default GlassNode;
