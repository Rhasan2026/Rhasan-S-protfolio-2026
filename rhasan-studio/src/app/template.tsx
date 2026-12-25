"use client";

import { motion } from "framer-motion";
import { APPLE_EASE } from "@/components/dynamic/DynamicLayouts";

/**
 * Route transition template — every navigation gets an Apple-style
 * soft crossfade with a gentle upward settle.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, ease: APPLE_EASE }}
    >
      {children}
    </motion.div>
  );
}
