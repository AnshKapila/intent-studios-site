"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { ServiceProcessStep } from "@/data/service-pages";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { INTENT_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ServiceProcessTimelineProps {
  serviceName: string;
  timeline: string;
  intro: string;
  steps: ServiceProcessStep[];
}

/**
 * Cobalt-inspired horizontal milestone & sign-off timeline adapted to Intent Studios DESIGN.md:
 * - Header: Left Eyebrow + .type-h2 + .type-p2 intro | Right large #F24E1E duration callout
 * - Desktop track: Elevated white/charcoal 16px-radius card with a scroll-triggered #F24E1E
 *   horizontal progress line sweeping left-to-right across timeline pills, connecting alternating
 *   top/bottom sign-off cards via 1px vertical stems. Final delivery card is inverted #F24E1E.
 * - Mobile: Clean vertical timeline with left #F24E1E rail.
 */
export function ServiceProcessTimeline({
  serviceName,
  timeline,
  intro,
  steps,
}: ServiceProcessTimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(trackRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isInView || prefersReducedMotion;

  return (
    <section
      aria-labelledby="service-process-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-12">
        {/* Cobalt 2-Column Header: Title & Intro (Left) + Large Accent Timeline Figure (Right) */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4 max-w-xl">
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

          <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
            <span className="tabular-nums text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.045em] text-[#F24E1E]">
              {timeline}
            </span>
            <span className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
              Typical {serviceName.toLowerCase()} sprint, kickoff to delivery
            </span>
          </div>
        </div>

        {/* Desktop & Tablet Horizontal Milestone Track (Cobalt Structure + Sweep Animation) */}
        <div
          ref={trackRef}
          className="hidden md:block w-full overflow-x-auto pb-2"
        >
          <div className="relative min-w-[960px] h-[460px] overflow-hidden rounded-[16px] border border-[#111111]/12 dark:border-white/12 bg-white dark:bg-[#1F1E1C] px-10">
            {/* Horizontal Center Base Track Line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#111111]/12 dark:bg-white/12"
            />

            {/* Animated #F24E1E Progress Line Sweep (Left -> Right on Viewport Entry) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
              animate={shouldAnimate ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.35, ease: INTENT_EASE }}
              style={{ transformOrigin: "left center" }}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#F24E1E]"
            />

            {/* 4 Evenly Distributed Columns along the Horizontal Track */}
            <div className="relative z-10 grid h-full grid-cols-4 gap-6">
              {steps.map((item, idx) => {
                const isTop = idx % 2 === 0;
                const isLast = idx === steps.length - 1;
                const pillDelay = prefersReducedMotion ? 0 : 0.15 + idx * 0.24;
                const cardDelay = prefersReducedMotion ? 0 : 0.28 + idx * 0.24;

                return (
                  <div
                    key={item.step}
                    className="relative flex h-full flex-col items-center justify-center"
                  >
                    {/* Center Timeline Pill on the Track */}
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.85 }
                      }
                      animate={
                        shouldAnimate
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.85 }
                      }
                      transition={{
                        duration: 0.4,
                        delay: pillDelay,
                        ease: INTENT_EASE,
                      }}
                      className={cn(
                        "relative z-20 inline-flex h-[30px] items-center justify-center rounded-full border px-3.5 text-[12.5px] font-medium tabular-nums whitespace-nowrap",
                        isLast
                          ? "border-[#F24E1E] bg-[#F24E1E] text-white"
                          : "border-[#111111]/15 dark:border-white/18 bg-white dark:bg-[#181817] text-[#111111] dark:text-white"
                      )}
                    >
                      {item.timeline}
                    </motion.span>

                    {/* Vertical 1px Connecting Stem */}
                    <motion.div
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion ? false : { scaleY: 0, opacity: 0 }
                      }
                      animate={
                        shouldAnimate
                          ? { scaleY: 1, opacity: 1 }
                          : { scaleY: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.35,
                        delay: pillDelay + 0.08,
                        ease: INTENT_EASE,
                      }}
                      style={{
                        transformOrigin: isTop ? "bottom center" : "top center",
                      }}
                      className={cn(
                        "absolute left-1/2 -translate-x-1/2 w-[1px] h-[34px]",
                        isTop ? "bottom-[calc(50%+15px)]" : "top-[calc(50%+15px)]",
                        isLast
                          ? "bg-[#F24E1E]"
                          : "bg-[#111111]/18 dark:bg-white/20"
                      )}
                    />

                    {/* Staggered Alternating Sign-Off Card (Top for 01/03, Bottom for 02/04) */}
                    <motion.article
                      initial={
                        prefersReducedMotion
                          ? false
                          : {
                              opacity: 0,
                              y: isTop ? -14 : 14,
                              scale: 0.96,
                            }
                      }
                      animate={
                        shouldAnimate
                          ? { opacity: 1, y: 0, scale: 1 }
                          : {
                              opacity: 0,
                              y: isTop ? -14 : 14,
                              scale: 0.96,
                            }
                      }
                      transition={{
                        duration: 0.5,
                        delay: cardDelay,
                        ease: INTENT_EASE,
                      }}
                      className={cn(
                        "absolute left-1/2 -translate-x-1/2 w-full max-w-[272px] rounded-[12px] border p-4 space-y-2.5",
                        isTop ? "bottom-[calc(50%+49px)]" : "top-[calc(50%+49px)]",
                        isLast
                          ? "border-[#F24E1E] bg-[#F24E1E] text-white shadow-[0_14px_32px_-12px_rgba(242,78,30,0.45)]"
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
                          isLast
                            ? "text-white/90"
                            : "text-[#52504C] dark:text-[#A3A09A]"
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
                            isLast
                              ? "text-white"
                              : "text-[#52504C] dark:text-[#A3A09A]"
                          )}
                        >
                          {item.milestone}
                        </span>
                      </div>
                    </motion.article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline Fallback */}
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
                    <span
                      className={cn(
                        "tabular-nums",
                        isLast ? "text-white/85" : "text-[#52504C] dark:text-[#A3A09A]"
                      )}
                    >
                      {item.timeline}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "text-[14px] leading-relaxed",
                      isLast ? "text-white/90" : "text-[#52504C] dark:text-[#A3A09A]"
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
