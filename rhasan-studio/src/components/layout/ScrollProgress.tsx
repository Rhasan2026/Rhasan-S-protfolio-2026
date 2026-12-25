"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgress — a 2px aurora-gradient hairline at the very top
 * of the viewport that fills with scroll depth. GPU-composited via
 * scaleX transform only (no layout thrash).
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-[64px] z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-indigo to-accent-rust"
    />
  );
}
