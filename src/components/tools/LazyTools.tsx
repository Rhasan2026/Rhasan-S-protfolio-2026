"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Lazy entry points for the free-tools widgets. Each tool is a heavy
 * client island (image generation SDK, PDF vault, compressor) below the
 * fold. Two-stage deferral (per Next.js lazy-loading docs):
 *  1. ssr:false from this Client Component wrapper keeps the code out of
 *     the initial route bundle and the server render entirely;
 *  2. LazyMount only mounts the chunk when its placeholder approaches
 *     the viewport (480px root margin), so visitors who never scroll
 *     there never download it. Reserved min-heights prevent layout shift.
 */
function ToolFallback({ minHeight }: { minHeight: string }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-2xl border border-border-subtle bg-elevated/40 ${minHeight}`}
    >
      <span className="sr-only">Loading tool…</span>
    </div>
  );
}

function LazyMount({
  minHeight,
  children,
}: {
  minHeight: string;
  children: ReactNode;
}) {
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

  return <div ref={ref} className={minHeight}>{ready ? children : <ToolFallback minHeight="min-h-full" />}</div>;
}

const AiImageGeneratorInner = dynamic(() => import("./AiImageGenerator"), {
  ssr: false,
  loading: () => <ToolFallback minHeight="min-h-full" />,
});
const ImageCompressorInner = dynamic(() => import("./ImageCompressor"), {
  ssr: false,
  loading: () => <ToolFallback minHeight="min-h-full" />,
});
const EbookVaultInner = dynamic(() => import("./EbookVault"), {
  ssr: false,
  loading: () => <ToolFallback minHeight="min-h-full" />,
});

export function AiImageGenerator() {
  return (
    <LazyMount minHeight="min-h-[540px]">
      <AiImageGeneratorInner />
    </LazyMount>
  );
}

export function ImageCompressor() {
  return (
    <LazyMount minHeight="min-h-[420px]">
      <ImageCompressorInner />
    </LazyMount>
  );
}

export function EbookVault() {
  return (
    <LazyMount minHeight="min-h-[380px]">
      <EbookVaultInner />
    </LazyMount>
  );
}
