"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INTENT_EASE } from "@/lib/motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * ClipCut-inspired smooth downward/upward text entry animation on scroll:
 * subtle vertical slide + soft blur-to-crisp focus reveal, strictly honoring prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 20,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: INTENT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
