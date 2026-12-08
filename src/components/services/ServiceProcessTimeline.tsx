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

  // Sequential left-to-right scroll slices along the pinned 0 -> 1 progress runway
  const sliceStart = Math.max(0.02, (idx / total) * 0.88);
  const sliceMid = Math.min(0.96, sliceStart + 0.12);
  const sliceEnd = Math.min(1, sliceStart + 0.22);

  const pillOpacity = useTransform(progress, [sliceStart, sliceMid], [0, 1]);
  const pillScale = useTransform(progress, [sliceStart, sliceMid], [0.8, 1]);
  const stemScaleY = useTransform(
    progress,
    [sliceStart + 0.03, sliceMid + 0.03],
    [0, 1]
  );
  const cardOpacity = useTransform(
    progress,
    [sliceStart + 0.05, sliceEnd],
    [0, 1]
  );
  const cardScale = useTransform(
    progress,
    [sliceStart + 0.05, sliceEnd],
    [0.92, 1]
  );
  const cardY = useTransform(
    progress,
    [sliceStart + 0.05, sliceEnd],
    [isTop ? -16 : 16, 0]
  );

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative flex h-full flex-col items-center justify-center"
    >
      {/* Center Step Pill on the Track */}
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
          "absolute left-1/2 -translate-x-1/2 w-[1px] h-[30px] transition-colors duration-200",
          isTop ? "bottom-[calc(50%+15px)]" : "top-[calc(50%+15px)]",
          isLast || isHovered
            ? "bg-[#F24E1E]"
            : "bg-[#111111]/18 dark:bg-white/20"
        )}
      />

      {/* Staggered Alternating Sign-Off Pop-Up Card (Zero clipping, no founder photo) */}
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
          "absolute left-1/2 -translate-x-1/2 w-full max-w-[276px] rounded-[12px] border p-4 space-y-2.5 transition-[border-color,box-shadow] duration-200",
          isTop ? "bottom-[calc(50%+45px)]" : "top-[calc(50%+45px)]",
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
            "text-[13px] leading-[1.45]",
            isLast ? "text-white/90" : "text-[#52504C] dark:text-[#A3A09A]"
          )}
        >
          {item.summary}
        </p>

        {/* Bottom Sign-Off Milestone Row (Clean text, no avatar photo) */}
        <div
          className={cn(
            "flex items-center pt-2 border-t",
            isLast
              ? "border-white/20"
              : "border-[#111111]/10 dark:border-white/10"
          )}
        >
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
 * Sticky scroll-pinned left-to-right loading bar process timeline:
 * - On desktop, the viewport pins when the section enters cleanly so scrolling downward
 *   scrubs the #F24E1E progress bar from left to right and pops up each step sequentially.
 * - Zero timings and zero founder photos on the cards.
 * - Generous 540px vertical track height so all alternating top/bottom cards are 100% visible.
 */
export function ServiceProcessTimeline({
  serviceName,
  intro,
  steps,
}: ServiceProcessTimelineProps) {
  const scrollRunwayRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: scrollRunwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  return (
    <section
      aria-labelledby="service-process-heading"
      className="relative overflow-x-clip border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] transition-colors duration-200"
    >
      {/* Desktop & Tablet: Sticky Scroll-Pinned Runway (pins in viewport while bar fills 0 -> 100%) */}
      <div
        ref={scrollRunwayRef}
        className={cn(
          "hidden md:block relative",
          prefersReducedMotion ? "py-20" : "h-[240vh]"
        )}
      >
        <div
          className={cn(
            prefersReducedMotion
              ? ""
              : "sticky top-0 flex min-h-screen flex-col justify-center py-14"
          )}
        >
          <div className="intent-container space-y-8">
            <div className="space-y-3 max-w-2xl">
              <SectionEyebrow>Process &amp; sign-offs</SectionEyebrow>
              <h2
                id="service-process-heading"
                className="type-h2 text-[#111111] dark:text-white"
              >
                How {serviceName.toLowerCase()}{" "}
                <span className="font-editorial font-normal">ships.</span>
              </h2>
              <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                {intro}
              </p>
            </div>

            <div className="w-full py-2">
              <div className="relative h-[540px] w-full px-2">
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
                <div className="relative z-10 grid h-full grid-cols-4 gap-5 lg:gap-6">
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
          </div>
        </div>
      </div>

      {/* Mobile Vertical Timeline Fallback (No Timings, No Founder Photo) */}
      <div className="md:hidden py-16">
        <div className="intent-container space-y-10">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Process &amp; sign-offs</SectionEyebrow>
            <h2 className="type-h2 text-[#111111] dark:text-white">
              How {serviceName.toLowerCase()}{" "}
              <span className="font-editorial font-normal">ships.</span>
            </h2>
            <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">{intro}</p>
          </div>

          <div className="relative pl-6 space-y-4">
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
                      <span
                        className={isLast ? "text-white/85" : "text-[#F24E1E]"}
                      >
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
                        "flex items-center pt-2 border-t text-[12.5px] font-medium",
                        isLast
                          ? "border-white/20 text-white"
                          : "border-[#111111]/10 dark:border-white/10 text-[#52504C] dark:text-[#A3A09A]"
                      )}
                    >
                      <span>{item.milestone}</span>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
