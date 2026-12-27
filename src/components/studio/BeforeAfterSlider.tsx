"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { springDivider } from "@/components/dynamic/DynamicLayouts";

/**
 * Draggable Before/After comparison slider with spring physics
 * (stiffness 300, damping 30) showcasing raw product photos vs.
 * clipped & retouched results.
 */
export default function BeforeAfterSlider({
  beforeImg = "/images/opt/studio-before.webp",
  afterImg = "/images/opt/studio-after.webp",
  beforeLabel = "RAW",
  afterLabel = "CLIPPED",
  beforeAlt = "Before: raw unedited product photo with dull lighting and messy background",
  afterAlt = "After: clean white background, professional clipping path and studio color correction",
}: {
  beforeImg?: string;
  afterImg?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeAlt?: string;
  afterAlt?: string;
} = {}) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging.current) updateFromClientX(e.clientX);
  };
  const stop = () => (dragging.current = false);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[1200/686] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-border-subtle bg-obsidian"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerLeave={stop}
      role="slider"
      aria-label="Before and after comparison slider, drag to inspect the retouch quality"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`${Math.round(pos)}%`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
        if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
      }}
    >
      {/* AFTER (base layer) */}
      <Image
        src={afterImg}
        alt={afterAlt}
        fill
        sizes="(max-width: 768px) 100vw, 1200px"
        className="object-cover"
        draggable={false}
      />
      {/* BEFORE (clipped to the left of the divider) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={beforeImg}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover"
          draggable={false}
        />
      </div>

      {/* Labels */}
      <span
        className="dark-island pointer-events-none absolute left-4 top-4 rounded-lg bg-obsidian/80 px-3 py-1.5 font-mono text-[11px] font-bold text-muted backdrop-blur transition-opacity duration-300"
        style={{ opacity: pos > 12 ? 1 : 0 }}
      >
        {beforeLabel}
      </span>
      <span
        className="dark-island pointer-events-none absolute right-4 top-4 rounded-lg bg-obsidian/80 px-3 py-1.5 font-mono text-[11px] font-bold text-accent-emerald backdrop-blur transition-opacity duration-300"
        style={{ opacity: pos < 88 ? 1 : 0 }}
      >
        {afterLabel}
      </span>

      {/* Divider with spring handle */}
      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <motion.div
          className="absolute inset-y-0 -left-px w-0.5 bg-accent shadow-[0_0_18px_rgba(6,182,212,0.7)]"
          layout
          transition={springDivider}
        />
        <motion.div
          className="dark-island absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-obsidian/90 text-accent shadow-[0_0_26px_rgba(6,182,212,0.6)] backdrop-blur"
          layout
          transition={springDivider}
        >
          <MoveHorizontal size={19} strokeWidth={2.2} />
        </motion.div>
      </div>
    </div>
  );
}
