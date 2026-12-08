"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import type { ServiceProcessStep } from "@/data/service-pages";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/utils";

interface ServiceProcessTimelineProps {
  serviceName: string;
  intro: string;
  steps: ServiceProcessStep[];
}

function ProcessStepColumn({
  item,
  idx,
  total,
  progress,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: {
  item: ServiceProcessStep;
  idx: number;
  total: number;
  progress: MotionValue<number>;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isTop = idx % 2 === 0;
  const isLast = idx === total - 1;

  // Sequential left-to-right scroll slices so each pop-up appears as the bar reaches it
  const sliceStart = Math.max(0.02, (idx / total) * 0.9);
  const sliceMid = Math.min(0.98, sliceStart + 0.14);
  const sliceEnd = Math.min(1, sliceStart + 0.24);

  const pillOpacity = useTransform(progress, [sliceStart, sliceMid], [0, 1]);
  const pillScale = useTransform(progress, [sliceStart, sliceMid], [0.8, 1]);
  const stemScaleY = useTransform(progress, [sliceStart + 0.04, sliceMid + 0.04], [0, 1]);
  const cardOpacity = useTransform(progress, [sliceStart + 0.06, sliceEnd], [0, 1]);
  const cardScale = useTransform(progress, [sliceStart + 0.06, sliceEnd], [0.92, 1]);
  const cardY = useTransform(
    progress,
    [sliceStart + 0.06, sliceEnd],
    [isTop ? -18 : 18, 0]
  );

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative flex h-full flex-col items-center justify-center"
    >
      {/* Center Step Pill on the Track (No Timings) */}
      <motion.span
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: pillOpacity, scale: pillScale }
        }
        className={cn(
          "relative z-20 inline-flex h-[30px] items-center justify-center rounded-full border px-3.5 text-[12.5px] font-medium tabular-nums whitespace-nowrap transition-colors duration-200",
          isLast || isHovered
            ? "border-[#F24E1E] bg-[#F24E1E] text-white"
            : "border-[#111111]/15 dark:border-white/18 bg-white dark:bg-[#181817] text-[#111111] dark:text-white"
        )}
      >
        Step {item.step}
      </motion.span>

      {/* Vertical 1px Connecting Stem */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { transformOrigin: isTop ? "bottom center" : "top center" }
            : {
                scaleY: stemScaleY,
                opacity: pillOpacity,
                transformOrigin: isTop ? "bottom center" : "top center",
              }
        }
        className={cn(
          "absolute left-1/2 -translate-x-1/2 w-[1px] h-[34px] transition-colors duration-200",
          isTop ? "bottom-[calc(50%+15px)]" : "top-[calc(50%+15px)]",
          isLast || isHovered
            ? "bg-[#F24E1E]"
            : "bg-[#111111]/18 dark:bg-white/20"
        )}
      />

      {/* Staggered Alternating Sign-Off Pop-Up Card (Exact same shape; pops up as loading bar passes) */}
      <motion.article
        style={
          prefersReducedMotion
            ? undefined
            : {
                opacity: cardOpacity,
                scale: cardScale,
                y: cardY,
              }
        }
        className={cn(
          "absolute left-1/2 -translate-x-1/2 w-full max-w-[272px] rounded-[12px] border p-4 space-y-2.5 transition-[border-color,box-shadow,transform] duration-200",
          isTop ? "bottom-[calc(50%+49px)]" : "top-[calc(50%+49px)]",
          isLast
            ? "border-[#F24E1E] bg-[#F24E1E] text-white shadow-[0_14px_32px_-12px_rgba(242,78,30,0.45)]"
            : isHovered
              ? "border-[#F24E1E]/60 bg-white dark:bg-[#1F1E1C] text-[#111111] dark:text-white shadow-[0_16px_32px_-14px_rgba(17,17,17,0.18)]"
              : "border-[#111111]/12 dark:border-white/12 bg-white dark:bg-[#181817] text-[#111111] dark:text-white"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "text-[12px] font-medium tracking-[0.01em]",
              isLast ? "text-white/80" : "text-[#F24E1E]"
            )}
          >
            Step {item.step}
          </span>
        </div>

        <h3
          className={cn(
            "text-[16px] font-medium leading-[1.25] tracking-[-0.015em]",
            isLast ? "text-white" : "text-[#111111] dark:text-white"
          )}
        >
          {item.title}
        </h3>

        <p
          className={cn(
            "text-[13px] leading-[1.45] line-clamp-2",
            isLast ? "text-white/90" : "text-[#52504C] dark:text-[#A3A09A]"
          )}
        >
          {item.summary}
        </p>

        {/* Bottom Sign-Off Avatar + Milestone Row */}
        <div
          className={cn(
            "flex items-center gap-2 pt-2 border-t",
            isLast
              ? "border-white/20"
              : "border-[#111111]/10 dark:border-white/10"
          )}
        >
          <img
            src="/images/founder-ansh.jpg"
            width={22}
            height={22}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-[22px] w-[22px] shrink-0 rounded-full object-cover object-top"
          />
          <span
            className={cn(
              "truncate text-[12px] font-medium",
              isLast ? "text-white" : "text-[#52504C] dark:text-[#A3A09A]"
            )}
          >
            {item.milestone}
          </span>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * Scroll-driven left-to-right loading bar process timeline:
 * - Zero timing labels anywhere in the process section.
 * - As the user scrolls through the section, the #F24E1E horizontal loading bar fills
 *   from left to right and each alternating top/bottom sign-off card pops up sequentially.
 * - Hovering any step highlights its card and track node.
 */
export function ServiceProcessTimeline({
  serviceName,
  intro,
  steps,
}: ServiceProcessTimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.82", "center 0.44"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.45,
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="service-process-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-12">
        {/* Clean Header (No Timing Callouts) */}
        <div className="space-y-4 max-w-2xl">
          <SectionEyebrow>Process &amp; sign-offs</SectionEyebrow>
          <h2
            id="service-process-heading"
            className="type-h2 text-[#111111] dark:text-white"
          >
            How {serviceName.toLowerCase()}{" "}
            <span className="font-editorial font-normal">ships.</span>
          </h2>
          <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">{intro}</p>
        </div>

        {/* Desktop & Tablet Scroll-Linked Horizontal Milestone Track */}
        <div className="hidden md:block w-full overflow-x-auto pb-2">
          <div className="relative min-w-[960px] h-[460px] px-4">
            {/* Horizontal Center Base Track Line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-[#111111]/12 dark:bg-white/12"
            />

            {/* Scroll-Driven #F24E1E Loading Bar Sweep (Left -> Right) */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleX: prefersReducedMotion ? 1 : smoothProgress,
                transformOrigin: "left center",
              }}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-[#F24E1E]"
            />

            {/* 4 Evenly Distributed Columns along the Horizontal Track */}
            <div className="relative z-10 grid h-full grid-cols-4 gap-6">
              {steps.map((item, idx) => (
                <ProcessStepColumn
                  key={item.step}
                  item={item}
                  idx={idx}
                  total={steps.length}
                  progress={smoothProgress}
                  isHovered={hoveredIdx === idx}
                  onHoverStart={() => setHoveredIdx(idx)}
                  onHoverEnd={() => setHoveredIdx(null)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline Fallback (No Timings) */}
        <div className="relative md:hidden pl-6 space-y-4">
          <div
            aria-hidden="true"
            className="absolute left-2 top-3 bottom-3 w-[2px] bg-[#F24E1E]/35"
          />
          {steps.map((item, idx) => {
            const isLast = idx === steps.length - 1;
            return (
              <div key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[22px] top-5 h-3 w-3 rounded-full border-2",
                    isLast
                      ? "border-[#F24E1E] bg-[#F24E1E]"
                      : "border-[#F24E1E] bg-white dark:bg-[#181817]"
                  )}
                />
                <article
                  className={cn(
                    "rounded-[12px] border p-5 space-y-2.5",
                    isLast
                      ? "border-[#F24E1E] bg-[#F24E1E] text-white"
                      : "border-[#111111]/12 dark:border-white/12 bg-white dark:bg-[#1F1E1C] text-[#111111] dark:text-white"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-[12.5px] font-medium">
                    <span className={isLast ? "text-white/85" : "text-[#F24E1E]"}>
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "text-[14px] leading-relaxed",
                      isLast
                        ? "text-white/90"
                        : "text-[#52504C] dark:text-[#A3A09A]"
                    )}
                  >
                    {item.summary}
                  </p>
                  <div
                    className={cn(
                      "flex items-center gap-2 pt-2 border-t text-[12.5px] font-medium",
                      isLast
                        ? "border-white/20 text-white"
                        : "border-[#111111]/10 dark:border-white/10 text-[#52504C] dark:text-[#A3A09A]"
                    )}
                  >
                    <img
                      src="/images/founder-ansh.jpg"
                      width={20}
                      height={20}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-5 w-5 shrink-0 rounded-full object-cover object-top"
                    />
                    <span>{item.milestone}</span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
