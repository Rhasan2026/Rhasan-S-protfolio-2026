"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Lazy entry points for the /work demo dashboards. Each dashboard is a
 * large interactive client island below the fold. Two-stage deferral
 * (per Next.js lazy-loading docs): ssr:false from this Client Component
 * wrapper keeps it out of the initial bundle/server render, and
 * LazyMount only mounts the chunk when its placeholder approaches the
 * viewport (480px root margin) — reserved height prevents layout shift.
 */
function PanelFallback() {
  return (
    <div
      aria-hidden
      className="min-h-[440px] animate-pulse rounded-2xl border border-border-subtle bg-elevated/40"
    >
      <span className="sr-only">Loading dashboard…</span>
    </div>
  );
}

function LazyMount({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "480px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref}>{ready ? children : <PanelFallback />}</div>;
}

const KnowledgeGraphInner = dynamic(() => import("./KnowledgeGraph"), {
  ssr: false,
  loading: () => <PanelFallback />,
});
const HrmDashboardInner = dynamic(() => import("./HrmDashboard"), {
  ssr: false,
  loading: () => <PanelFallback />,
});
const CrmDashboardInner = dynamic(() => import("./CrmDashboard"), {
  ssr: false,
  loading: () => <PanelFallback />,
});
const LeadGenDashboardInner = dynamic(() => import("./LeadGenDashboard"), {
  ssr: false,
  loading: () => <PanelFallback />,
});

export function KnowledgeGraph() {
  return (
    <LazyMount>
      <KnowledgeGraphInner />
    </LazyMount>
  );
}

export function HrmDashboard() {
  return (
    <LazyMount>
      <HrmDashboardInner />
    </LazyMount>
  );
}

export function CrmDashboard() {
  return (
    <LazyMount>
      <CrmDashboardInner />
    </LazyMount>
  );
}

export function LeadGenDashboard() {
  return (
    <LazyMount>
      <LeadGenDashboardInner />
    </LazyMount>
  );
}
