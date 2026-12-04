"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ServiceCapabilityBlock } from "@/data/service-pages";
import { INTENT_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ServiceDeliverableCardsProps {
  capabilities: ServiceCapabilityBlock[];
}

/**
 * Interactive 4-box deliverable grid under "How it runs":
 * - Hover or click any card to focus/expand its micro-deliverables & studio edge
 * - Active/hovered card elevates to pure white (#FFFFFF) in light mode / #262523 in dark mode
 * - Fully keyboard & touch accessible
 */
export function ServiceDeliverableCards({
  capabilities,
}: ServiceDeliverableCardsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2 pt-2">
      {capabilities.map((cap, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            key={cap.title}
            type="button"
            data-button-shape="media"
            aria-expanded={isActive}
            onClick={() => setActiveIndex(idx)}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            className={cn(
              "group flex flex-col justify-between gap-4 rounded-[16px] border p-6 text-left cursor-pointer",
              "transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F24E1E]",
              isActive
                ? "-translate-y-1 border-[#111111]/18 bg-white shadow-[0_16px_36px_-14px_rgba(17,17,17,0.12)] dark:border-white/22 dark:bg-[#262523] dark:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.45)]"
                : "border-[#111111]/10 bg-[#F7F4F1] hover:border-[#111111]/18 hover:bg-white/80 dark:border-white/10 dark:bg-[#1F1E1C] dark:hover:bg-[#242321]"
            )}
          >
            <div className="w-full space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                  {cap.index}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 text-[#7C756D] dark:text-[#A3A09A] transition-transform duration-300",
                    isActive && "rotate-180 text-[#F24E1E]"
                  )}
                />
              </div>
              <h3 className="type-h3 text-[#111111] dark:text-white transition-colors duration-200 group-hover:text-[#F24E1E]">
                {cap.title}
              </h3>
              <p className="text-[14.5px] leading-[22px] text-[#52504C] dark:text-[#A3A09A]">
                {cap.detail}
              </p>
            </div>

            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, height: "auto" }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={{ duration: 0.28, ease: INTENT_EASE }}
                  className="w-full overflow-hidden"
                >
                  <div className="space-y-3 border-t border-[#111111]/10 dark:border-white/10 pt-4">
                    <ul className="space-y-1.5">
                      {cap.microDeliverables.map((micro) => (
                        <li
                          key={micro}
                          className="flex items-center gap-2 text-[13px] font-medium text-[#111111] dark:text-white/90"
                        >
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#F24E1E]"
                            aria-hidden="true"
                          />
                          <span>{micro}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[12.5px] leading-[18px] text-[#52504C] dark:text-[#FFD1C2]">
                      {cap.studioEdge}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        );
      })}
    </div>
  );
}
