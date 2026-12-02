"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { enter } from "@/lib/motion";

/** 8px fade-up, once. Use once per section, not per paragraph. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} {...enter}>
      {children}
    </motion.div>
  );
}
