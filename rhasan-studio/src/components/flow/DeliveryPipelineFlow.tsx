"use client";

import type { Node, Edge, NodeTypes } from "@xyflow/react";
import { Search, PenTool, Globe, Cpu, Bot, ShieldCheck, Server, HeartHandshake, FileText } from "lucide-react";
import FlowCanvas from "./FlowCanvas";
import GlassNode, { type GlassNodeData } from "./GlassNode";

const nodeTypes: NodeTypes = { glass: GlassNode };

/**
 * HOME — "How a build actually ships."
 * The studio delivery pipeline as an n8n-style workflow:
 * one brief in, three parallel engineering tracks, one maintained launch out.
 */
const initialNodes: Node<GlassNodeData>[] = [
  {
    id: "brief",
    type: "glass",
    position: { x: 240, y: 0 },
    data: { label: "Project Brief", sub: "Scope call + fixed-price quote", icon: FileText, accent: "accent", handles: { source: true } },
  },
  {
    id: "discovery",
    type: "glass",
    position: { x: 240, y: 108 },
    data: { label: "Discovery", sub: "Domain, Cloudflare, schema design", icon: Search, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "design",
    type: "glass",
    position: { x: 240, y: 216 },
    data: { label: "Design System", sub: "Obsidian tokens, bento layout, motion spec", icon: PenTool, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "web",
    type: "glass",
    position: { x: 30, y: 336 },
    data: { label: "Web Platform", sub: "Next.js 16 · React 19 · Prisma", icon: Globe, accent: "accent", chip: "TS", handles: { source: true, target: true } },
  },
  {
    id: "rust",
    type: "glass",
    position: { x: 240, y: 336 },
    data: { label: "Rust / REA Core", sub: "Axum · Tokio · event bus agents", icon: Cpu, accent: "accent-rust", chip: "p95 < 5ms", handles: { source: true, target: true } },
  },
  {
    id: "ai",
    type: "glass",
    position: { x: 450, y: 336 },
    data: { label: "AI / RAG Layer", sub: "pgvector hybrid + 26-model gateway", icon: Bot, accent: "accent-indigo", chip: "RAG", handles: { source: true, target: true } },
  },
  {
    id: "qa",
    type: "glass",
    position: { x: 240, y: 456 },
    data: { label: "QA & Hardening", sub: "Type safety, Lighthouse 100, WAF", icon: ShieldCheck, accent: "accent", handles: { source: true, target: true } },
  },
  {
    id: "deploy",
    type: "glass",
    position: { x: 240, y: 564 },
    data: { label: "Deploy", sub: "Docker · CI/CD · VPS or Vercel", icon: Server, accent: "accent-emerald", badge: "LIVE", handles: { source: true, target: true } },
  },
  {
    id: "care",
    type: "glass",
    position: { x: 240, y: 672 },
    data: { label: "60-Day Care", sub: "Free maintenance warranty window", icon: HeartHandshake, accent: "accent-emerald", handles: { target: true } },
  },
];

const initialEdges: Edge[] = [
  { id: "e1", source: "brief", target: "discovery", animated: true },
  { id: "e2", source: "discovery", target: "design", animated: true },
  { id: "e3", source: "design", target: "web", animated: true },
  { id: "e4", source: "design", target: "rust", animated: true, style: { stroke: "rgba(249,115,22,0.55)" } },
  { id: "e5", source: "design", target: "ai", animated: true, style: { stroke: "rgba(99,102,241,0.55)" } },
  { id: "e6", source: "web", target: "qa", animated: true },
  { id: "e7", source: "rust", target: "qa", animated: true, style: { stroke: "rgba(249,115,22,0.55)" } },
  { id: "e8", source: "ai", target: "qa", animated: true, style: { stroke: "rgba(99,102,241,0.55)" } },
  { id: "e9", source: "qa", target: "deploy", animated: true },
  { id: "e10", source: "deploy", target: "care", animated: true, style: { stroke: "rgba(16,185,129,0.6)" } },
];

export default function DeliveryPipelineFlow() {
  return (
    <FlowCanvas
      initialNodes={initialNodes}
      initialEdges={initialEdges}
      nodeTypes={nodeTypes}
      ariaLabel="RhasanStudio delivery pipeline — interactive workflow graph. Drag nodes to rearrange, drag between the dots to wire your own stages."
      className="h-[520px] sm:h-[620px]"
    />
  );
}
