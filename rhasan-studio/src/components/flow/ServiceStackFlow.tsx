"use client";

import type { Node, Edge, NodeTypes } from "@xyflow/react";
import { Layers, Globe, Cpu, Bot, Boxes, Server, SearchCode } from "lucide-react";
import FlowCanvas from "./FlowCanvas";
import GlassNode, { type GlassNodeData } from "./GlassNode";

const nodeTypes: NodeTypes = { glass: GlassNode };

/**
 * SERVICES — "Compose your stack."
 * Real fixed-price tiers on the left, engineering modules on the right.
 * Drag a wire from a tier's dot onto any module to compose the exact
 * stack you'd get in the quote calculator below.
 */
const initialNodes: Node<GlassNodeData>[] = [
  // Tier nodes (left column)
  {
    id: "tier-starter",
    type: "glass",
    position: { x: 0, y: 40 },
    data: {
      label: "Starter Launchpad",
      sub: "Marketing site · landing pages",
      chip: "$650 – $1,800",
      icon: Layers,
      accent: "accent",
      handles: { source: true, position: undefined },
    },
  },
  {
    id: "tier-growth",
    type: "glass",
    position: { x: 0, y: 190 },
    data: {
      label: "Growth Full-Stack Web App",
      sub: "Dashboards · auth · database",
      chip: "$1,800 – $5,500",
      icon: Layers,
      accent: "accent",
      handles: { source: true },
    },
  },
  {
    id: "tier-ai",
    type: "glass",
    position: { x: 0, y: 340 },
    data: {
      label: "AI, RAG & Lead-Gen SaaS",
      sub: "Retrieval · multi-LLM · citations",
      chip: "$5,500 – $12,000",
      icon: Layers,
      accent: "accent",
      handles: { source: true },
    },
  },
  {
    id: "tier-enterprise",
    type: "glass",
    position: { x: 0, y: 490 },
    data: {
      label: "Enterprise Rust Ecosystem",
      sub: "REA event bus · microservices",
      chip: "$12,000 – $20,000",
      icon: Layers,
      accent: "accent",
      handles: { source: true },
    },
  },

  // Module nodes (right column)
  {
    id: "mod-next",
    type: "glass",
    position: { x: 420, y: 0 },
    data: { label: "Next.js 16 App", sub: "App Router · React 19 · SSR/ISR", icon: Globe, accent: "accent", handles: { target: true, source: true } },
  },
  {
    id: "mod-rust",
    type: "glass",
    position: { x: 420, y: 150 },
    data: { label: "Rust API Core", sub: "Axum · Tokio · WASM processors", icon: Cpu, accent: "accent-rust", handles: { target: true, source: true } },
  },
  {
    id: "mod-rag",
    type: "glass",
    position: { x: 420, y: 300 },
    data: { label: "RAG Pipeline", sub: "pgvector HNSW · rerank · citations", icon: Bot, accent: "accent-indigo", handles: { target: true, source: true } },
  },
  {
    id: "mod-3d",
    type: "glass",
    position: { x: 420, y: 450 },
    data: { label: "Three.js Experience", sub: "R3F scenes · shaders · 60fps", icon: Boxes, accent: "accent-indigo", handles: { target: true, source: true } },
  },
  {
    id: "mod-devops",
    type: "glass",
    position: { x: 420, y: 600 },
    data: { label: "DevOps Setup", sub: "Docker · CI/CD · Cloudflare WAF", icon: Server, accent: "accent-emerald", handles: { target: true, source: true } },
  },
  {
    id: "mod-seo",
    type: "glass",
    position: { x: 420, y: 750 },
    data: { label: "SEO / GEO / AEO", sub: "Schema · sitemaps · AI citations", icon: SearchCode, accent: "accent-emerald", handles: { target: true, source: true } },
  },
];

const initialEdges: Edge[] = [
  { id: "s1", source: "tier-starter", target: "mod-next", animated: true },
  { id: "s2", source: "tier-starter", target: "mod-devops", animated: true, style: { stroke: "rgba(16,185,129,0.55)" } },
  { id: "s3", source: "tier-growth", target: "mod-next", animated: true },
  { id: "s4", source: "tier-growth", target: "mod-devops", animated: true, style: { stroke: "rgba(16,185,129,0.55)" } },
  { id: "s5", source: "tier-ai", target: "mod-rag", animated: true, style: { stroke: "rgba(99,102,241,0.55)" } },
  { id: "s6", source: "tier-enterprise", target: "mod-rust", animated: true, style: { stroke: "rgba(249,115,22,0.55)" } },
];

export default function ServiceStackFlow() {
  return (
    <FlowCanvas
      initialNodes={initialNodes}
      initialEdges={initialEdges}
      nodeTypes={nodeTypes}
      direction="LR"
      ariaLabel="Compose-your-stack graph. Drag a wire from a price tier node onto any engineering module to see how tiers map to capabilities."
      className="h-[540px] sm:h-[640px]"
    />
  );
}
