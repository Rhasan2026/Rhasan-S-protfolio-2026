"use client";

import type { Node, Edge, NodeTypes } from "@xyflow/react";
import { FileStack, Anchor, Braces, Gauge, Search, Bot, MessageSquareQuote, Mic, Sparkles } from "lucide-react";
import FlowCanvas from "./FlowCanvas";
import GlassNode, { type GlassNodeData } from "./GlassNode";

const nodeTypes: NodeTypes = { glass: GlassNode };

/**
 * GROWTH — "The three-layer visibility funnel."
 * Signals you engineer on the left, the three optimization layers in the
 * middle, and the search surfaces that reward you on the right.
 */
const initialNodes: Node<GlassNodeData>[] = [
  // Signal sources (left)
  {
    id: "sig-content", type: "glass", position: { x: 0, y: 40 },
    data: { label: "Answer-Ready Content", sub: "30 money questions, Q&A format", icon: FileStack, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "sig-entity", type: "glass", position: { x: 0, y: 190 },
    data: { label: "Entity Grounding", sub: "Consistent facts across the web", icon: Anchor, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "sig-schema", type: "glass", position: { x: 0, y: 340 },
    data: { label: "JSON-LD Schema", sub: "FAQPage · HowTo · Service", icon: Braces, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "sig-cwv", type: "glass", position: { x: 0, y: 490 },
    data: { label: "Core Web Vitals 99+", sub: "Sub-second LCP · SSR/ISR", icon: Gauge, accent: "accent", handles: { source: true, target: true } },
  },

  // Optimization layers (middle)
  {
    id: "layer-seo", type: "glass", position: { x: 400, y: 120 },
    data: { label: "SEO Layer", sub: "Rank pages in Google", icon: Search, accent: "accent", badge: "L1", handles: { source: true, target: true } },
  },
  {
    id: "layer-geo", type: "glass", position: { x: 400, y: 280 },
    data: { label: "GEO Layer", sub: "Get cited by AI engines", icon: Bot, accent: "accent-indigo", badge: "L2", handles: { source: true, target: true } },
  },
  {
    id: "layer-aeo", type: "glass", position: { x: 400, y: 440 },
    data: { label: "AEO Layer", sub: "Own the answer boxes", icon: MessageSquareQuote, accent: "accent-emerald", badge: "L3", handles: { source: true, target: true } },
  },

  // Surfaces (right)
  {
    id: "surf-google", type: "glass", position: { x: 800, y: 40 },
    data: { label: "Google SERP", sub: "Rankings · map pack · index", icon: Search, accent: "accent", handles: { target: true } },
  },
  {
    id: "surf-ai", type: "glass", position: { x: 800, y: 190 },
    data: { label: "ChatGPT & Perplexity", sub: "Brand cited in synthesized answers", icon: Sparkles, accent: "accent-indigo", handles: { target: true } },
  },
  {
    id: "surf-snip", type: "glass", position: { x: 800, y: 340 },
    data: { label: "Featured Snippets", sub: "Position zero + People Also Ask", icon: MessageSquareQuote, accent: "accent-emerald", handles: { target: true } },
  },
  {
    id: "surf-voice", type: "glass", position: { x: 800, y: 490 },
    data: { label: "Voice Assistants", sub: "Verbatim answer lift", icon: Mic, accent: "accent-emerald", handles: { target: true } },
  },
];

const initialEdges: Edge[] = [
  { id: "g1", source: "sig-content", target: "layer-seo", animated: true },
  { id: "g2", source: "sig-content", target: "layer-aeo", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "g3", source: "sig-entity", target: "layer-geo", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "g4", source: "sig-schema", target: "layer-aeo", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "g5", source: "sig-schema", target: "layer-geo", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "g6", source: "sig-cwv", target: "layer-seo", animated: true },
  { id: "g7", source: "layer-seo", target: "surf-google", animated: true },
  { id: "g8", source: "layer-seo", target: "surf-snip", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "g9", source: "layer-geo", target: "surf-ai", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "g10", source: "layer-aeo", target: "surf-snip", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "g11", source: "layer-aeo", target: "surf-voice", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
];

export default function SearchVisibilityFlow() {
  return (
    <FlowCanvas
      initialNodes={initialNodes}
      initialEdges={initialEdges}
      nodeTypes={nodeTypes}
      direction="LR"
      ariaLabel="Search visibility funnel graph — signal sources feed the SEO, GEO and AEO layers, which output to Google, AI engines, snippets and voice surfaces. Drag nodes and wires to explore."
      className="h-[560px] sm:h-[640px]"
    />
  );
}
