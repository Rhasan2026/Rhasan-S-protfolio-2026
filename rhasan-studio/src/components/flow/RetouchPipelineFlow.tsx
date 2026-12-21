"use client";

import { useEffect, useMemo, useState } from "react";
import type { Node, Edge, NodeTypes } from "@xyflow/react";
import { Upload, ScanLine, PenTool, Palette, BadgeCheck, Send } from "lucide-react";
import FlowCanvas from "./FlowCanvas";
import GlassNode, { type GlassNodeData } from "./GlassNode";

const nodeTypes: NodeTypes = { glass: GlassNode };

/**
 * STUDIO — the live retouch pipeline.
 * A processing highlight travels stage-by-stage through the graph,
 * exactly how a batch of e-commerce images moves through the studio.
 * Nodes stay draggable; drag between dots to wire custom hand-offs.
 */
const STAGES = [
  { id: "raw", label: "Raw Upload", sub: "SFTP · API · Drive drop", icon: Upload, accent: "accent" },
  { id: "mask", label: "AI Pre-Mask", sub: "Segmentation draft, 40ms/img", icon: ScanLine, accent: "accent" },
  { id: "clip", label: "Hand Clipping Path", sub: "100% bezier — no auto-select", icon: PenTool, accent: "accent", chip: "$0.25+" },
  { id: "grade", label: "Color Grade", sub: "White balance · retouch · dust", icon: Palette, accent: "accent" },
  { id: "qa", label: "QA Pass", sub: "Senior retoucher sign-off", icon: BadgeCheck, accent: "accent" },
  { id: "ship", label: "Delivery", sub: "Marketplace-ready · any format", icon: Send, accent: "accent-emerald", badge: "6H TRIAL" },
] as const;

const buildNodes = (active: number): Node<GlassNodeData>[] =>
  STAGES.map((s, i) => ({
    id: s.id,
    type: "glass",
    position: { x: i % 2 === 0 ? 140 : 400, y: i * 112 },
    data: {
      label: s.label,
      sub: s.sub,
      icon: s.icon,
      chip: "chip" in s ? s.chip : undefined,
      badge: "badge" in s && i === active ? s.badge : undefined,
      accent: i === active ? s.accent : "muted",
      handles: { source: i < STAGES.length - 1, target: i > 0 },
    },
  }));

const buildEdges = (active: number): Edge[] =>
  STAGES.slice(0, -1).map((s, i) => ({
    id: `${s.id}-${STAGES[i + 1].id}`,
    source: s.id,
    target: STAGES[i + 1].id,
    animated: i === active || i === active - 1,
    style: {
      stroke: i === active ? "#06b6d4" : i === active - 1 ? "rgba(6,182,212,0.35)" : "rgba(255,255,255,0.12)",
      strokeWidth: i === active ? 2 : 1.5,
    },
  }));

export default function RetouchPipelineFlow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % STAGES.length), 2200);
    return () => clearInterval(t);
  }, []);

  // Memoize so the canvas only re-syncs when the highlighted stage changes.
  const nodes = useMemo(() => buildNodes(active), [active]);
  const edges = useMemo(() => buildEdges(active), [active]);

  return (
    <FlowCanvas
      initialNodes={nodes}
      initialEdges={edges}
      nodeTypes={nodeTypes}
      ariaLabel="Live retouch pipeline. The processing highlight travels through each stage; drag nodes and wire your own hand-offs."
      className="h-[560px] sm:h-[660px]"
    />
  );
}
