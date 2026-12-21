"use client";

import type { Node, Edge, NodeTypes } from "@xyflow/react";
import { User, Sparkles, BookOpen, Zap, Briefcase, Globe, Store } from "lucide-react";
import FlowCanvas from "./FlowCanvas";
import GlassNode, { type GlassNodeData } from "./GlassNode";

const nodeTypes: NodeTypes = { glass: GlassNode };

/**
 * FREE TOOLS — "Wire the tools into your workflow."
 * A hub-and-spoke graph centered on you. Every tool speaks to the
 * platforms it feeds — and you can draw your own wires between any
 * dots, n8n-style, to sketch the automation you want us to build.
 */
const initialNodes: Node<GlassNodeData>[] = [
  {
    id: "you", type: "glass", position: { x: 300, y: 280 },
    data: { label: "You", sub: "Start here — drag wires between any dots", icon: User, accent: "accent", badge: "HUB", handles: { source: true, target: true } },
  },

  // Tools (top)
  {
    id: "tool-gen", type: "glass", position: { x: 40, y: 20 },
    data: { label: "AI Image Generator", sub: "Prompt → styled 1024px PNG", icon: Sparkles, accent: "accent-indigo", handles: { source: true, target: true } },
  },
  {
    id: "tool-ebook", type: "glass", position: { x: 300, y: 0 },
    data: { label: "E-Book Vault", sub: "3 engineering PDFs, free", icon: BookOpen, accent: "accent-emerald", handles: { source: true, target: true } },
  },
  {
    id: "tool-webp", type: "glass", position: { x: 560, y: 20 },
    data: { label: "WebP Optimizer", sub: "On-device batch compression", icon: Zap, accent: "accent", handles: { source: true, target: true } },
  },

  // Destinations (bottom)
  {
    id: "dest-store", type: "glass", position: { x: 40, y: 560 },
    data: { label: "E-Commerce Store", sub: "Amazon · Shopify catalogs", icon: Store, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "dest-web", type: "glass", position: { x: 300, y: 590 },
    data: { label: "Your Website", sub: "Optimized media pipeline", icon: Globe, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "dest-project", type: "glass", position: { x: 560, y: 560 },
    data: { label: "Client Project", sub: "Sketch it → we build it", icon: Briefcase, accent: "accent-rust", handles: { source: true, target: true } },
  },
];

const initialEdges: Edge[] = [
  { id: "t1", source: "tool-gen", target: "you", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "t2", source: "tool-ebook", target: "you", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "t3", source: "tool-webp", target: "you", animated: true },
  { id: "t4", source: "you", target: "dest-store", animated: true },
  { id: "t5", source: "you", target: "dest-web", animated: true },
  { id: "t6", source: "you", target: "dest-project", animated: true, style: { stroke: "rgba(249,115,22,0.5)" } },
];

export default function ToolsNetworkFlow() {
  return (
    <FlowCanvas
      initialNodes={initialNodes}
      initialEdges={initialEdges}
      nodeTypes={nodeTypes}
      ariaLabel="Free tools network graph — you at the hub, tools above, destinations below. Drag between any connector dots to sketch your own workflow."
      className="h-[560px] sm:h-[660px]"
    />
  );
}
