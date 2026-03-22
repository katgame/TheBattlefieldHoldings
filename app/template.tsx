"use client";

import { motion, useReducedMotion } from "framer-motion";
import { easeOut, duration } from "@/lib/motion";

/** Soft enter on each navigation — pairs with layout chrome staying fixed */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return children;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.section, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
