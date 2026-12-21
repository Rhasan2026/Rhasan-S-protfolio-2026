"use client";

import type { Node, Edge, NodeTypes } from "@xyflow/react";
import { User, MonitorSmartphone, Cpu, Database, CloudCog } from "lucide-react";
import FlowCanvas from "./FlowCanvas";
import GlassNode, { type GlassNodeData } from "./GlassNode";

const nodeTypes: NodeTypes = { glass: GlassNode };

/**
 * ABOUT — the architect's capability map.
 * One founder node at the center; four engineering clusters orbit it,
 * each wired to the concrete technologies inside it.
 */
const initialNodes: Node<GlassNodeData>[] = [
  {
    id: "founder", type: "glass", position: { x: 300, y: 280 },
    data: { label: "Rakibul Hasan", sub: "@Rhasan@dev — Founder & Lead Architect", icon: User, accent: "accent", badge: "CORE", handles: { source: true, target: true } },
  },

  // Cluster heads
  {
    id: "cl-fe", type: "glass", position: { x: 40, y: 60 },
    data: { label: "Frontend & 3D", icon: MonitorSmartphone, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "cl-be", type: "glass", position: { x: 560, y: 60 },
    data: { label: "Backend & Systems", icon: Cpu, accent: "accent-rust", handles: { source: true, target: true } },
  },
  {
    id: "cl-ai", type: "glass", position: { x: 40, y: 540 },
    data: { label: "Database & AI", icon: Database, accent: "accent-indigo", handles: { source: true, target: true } },
  },
  {
    id: "cl-ops", type: "glass", position: { x: 560, y: 540 },
    data: { label: "DevOps & Search", icon: CloudCog, accent: "accent-emerald", handles: { source: true, target: true } },
  },

  // Leaf technologies
  {
    id: "fe-next", type: "glass", position: { x: 0, y: 700 },
    data: { label: "Next.js 16", chip: "React 19", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "fe-three", type: "glass", position: { x: 200, y: 700 },
    data: { label: "Three.js / R3F", chip: "60fps", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "be-rust", type: "glass", position: { x: 460, y: 700 },
    data: { label: "Rust + Axum", chip: "p95 < 5ms", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "be-fastapi", type: "glass", position: { x: 660, y: 700 },
    data: { label: "Python FastAPI", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "ai-pg", type: "glass", position: { x: 0, y: 900 },
    data: { label: "PostgreSQL + pgvector", chip: "HNSW", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "ai-rag", type: "glass", position: { x: 200, y: 900 },
    data: { label: "RAG Pipelines", chip: "26 models", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "ops-docker", type: "glass", position: { x: 460, y: 900 },
    data: { label: "Docker + CI/CD", accent: "muted", handles: { target: true, source: true } },
  },
  {
    id: "ops-seo", type: "glass", position: { x: 660, y: 900 },
    data: { label: "SEO / GEO / AEO", accent: "muted", handles: { target: true, source: true } },
  },
];

const initialEdges: Edge[] = [
  { id: "a1", source: "founder", target: "cl-fe", animated: true },
  { id: "a2", source: "founder", target: "cl-be", animated: true, style: { stroke: "rgba(249,115,22,0.5)" } },
  { id: "a3", source: "founder", target: "cl-ai", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "a4", source: "founder", target: "cl-ops", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "a5", source: "cl-fe", target: "fe-next", animated: true },
  { id: "a6", source: "cl-fe", target: "fe-three", animated: true },
  { id: "a7", source: "cl-be", target: "be-rust", animated: true, style: { stroke: "rgba(249,115,22,0.5)" } },
  { id: "a8", source: "cl-be", target: "be-fastapi", animated: true, style: { stroke: "rgba(249,115,22,0.5)" } },
  { id: "a9", source: "cl-ai", target: "ai-pg", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "a10", source: "cl-ai", target: "ai-rag", animated: true, style: { stroke: "rgba(99,102,241,0.5)" } },
  { id: "a11", source: "cl-ops", target: "ops-docker", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
  { id: "a12", source: "cl-ops", target: "ops-seo", animated: true, style: { stroke: "rgba(16,185,129,0.5)" } },
];

export default function SkillsGraphFlow() {
  return (
    <FlowCanvas
      initialNodes={initialNodes}
      initialEdges={initialEdges}
      nodeTypes={nodeTypes}
      ariaLabel="Founder capability graph — Rakibul Hasan at the center, four engineering clusters wired to the concrete technologies. Drag nodes and wires to explore."
      className="h-[560px] sm:h-[680px]"
    />
  );
}
