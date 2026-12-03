"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export function ProjectScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 45%"],
  });
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 1]);
  const opacity = useSpring(rawOpacity, { stiffness: 130, damping: 26, mass: 0.5 });

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
