"use client";

import { useState } from "react";
import type { ServiceSubcategory } from "@/data/service-pages";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ServiceSubcategoriesAccordionProps {
  serviceShortName: string;
  intro: string;
  subcategories: ServiceSubcategory[];
}

/**
 * Single-line 4-panel horizontal hover accordion:
 * - On desktop (lg+), all 4 cards sit in one row (`h-[500px]`).
 * - Hovering (or clicking/focusing) any panel smoothly expands it to reveal full details,
 *   micro-deliverables, background photograph, and a Secondary Button CTA.
 * - The other 3 panels collapse into narrow vertical strips showing only their index and
 *   heading rotated 90 degrees reading bottom-to-top (`writing-mode: vertical-rl; rotate(180deg)`).
 */
export function ServiceSubcategoriesAccordion({
  serviceShortName,
  intro,
  subcategories,
}: ServiceSubcategoriesAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      aria-labelledby="subcategories-heading"
      className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl">
          <SectionEyebrow>Sub-categories</SectionEyebrow>
          <h2
            id="subcategories-heading"
            className="type-h2 text-[#111111] dark:text-white"
          >
            Where we focus within{" "}
            <span className="font-editorial font-normal">
              {serviceShortName.toLowerCase()}.
            </span>
          </h2>
          <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">{intro}</p>
        </div>

        {/* Desktop: Single-Row 4-Panel Horizontal Accordion */}
        <div className="hidden lg:flex h-[500px] w-full gap-3">
          {subcategories.map((sub, idx) => {
            const isActive = idx === activeIndex;

            return (
              <div
                key={sub.title}
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group relative flex h-full min-w-0 cursor-pointer overflow-hidden rounded-[16px]",
                  "border border-[#111111]/12 dark:border-white/12 bg-[#111111]",
                  "transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  isActive ? "flex-[4.5]" : "flex-[0.85]"
                )}
              >
                {/* Full-bleed background photograph */}
                <img
                  src={sub.photo.src}
                  srcSet={sub.photo.srcSet}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width={sub.photo.width}
                  height={sub.photo.height}
                  alt={sub.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: sub.photo.objectPosition || "50% 50%" }}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "scale-100 opacity-85"
                      : "scale-105 opacity-45 grayscale-[35%]"
                  )}
                />

                {/* Contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, rgba(17,17,17,0.35) 0%, rgba(17,17,17,0.68) 45%, rgba(17,17,17,0.92) 100%)"
                      : "linear-gradient(180deg, rgba(17,17,17,0.58) 0%, rgba(17,17,17,0.82) 100%)",
                  }}
                />

                {/* COLLAPSED STATE: Index at top + Vertical 90° bottom-to-top heading */}
                <div
                  aria-hidden={isActive}
                  className={cn(
                    "absolute inset-0 z-10 flex flex-col items-center justify-between py-7 px-3",
                    "transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "pointer-events-none opacity-0"
                      : "opacity-100 delay-100"
                  )}
                >
                  <span className="tabular-nums text-[13px] font-semibold text-[#FFD1C2]">
                    {sub.index}
                  </span>

                  <span
                    className="whitespace-nowrap text-[20px] font-medium tracking-[-0.02em] text-white/95 select-none"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {sub.title}
                  </span>
                </div>

                {/* EXPANDED STATE: Full category overview, micro-deliverables & Secondary CTA */}
                <div
                  aria-hidden={!isActive}
                  className={cn(
                    "relative z-10 flex h-full w-full min-w-[440px] flex-col justify-between p-8",
                    "transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "opacity-100 translate-y-0 delay-150"
                      : "pointer-events-none opacity-0 translate-y-3"
                  )}
                >
                  {/* Top row */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-[12px] font-medium text-[#FFD1C2] backdrop-blur-md">
                      <span className="tabular-nums font-semibold text-[#F24E1E]">
                        {sub.index}
                      </span>
                      <span>Focus area</span>
                    </span>
                  </div>

                  {/* Bottom content stack */}
                  <div className="space-y-5 max-w-xl">
                    <div className="space-y-2.5">
                      <h3 className="text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                        {sub.title}
                      </h3>
                      <p className="type-p2 text-white/85">{sub.summary}</p>
                    </div>

                    {/* Micro-deliverables */}
                    <div className="flex flex-wrap gap-2">
                      {sub.microDeliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-white/15 bg-white/12 px-3 py-1.5 text-[12px] font-medium leading-none text-white backdrop-blur-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Secondary Button CTA to visit that subpage */}
                    <div className="pt-1">
                      <Button
                        href={sub.href}
                        variant="secondary"
                        size="md"
                        showArrow
                        className="border-white/25 bg-white text-[#111111] hover:bg-[#F7F4F1] hover:border-white dark:bg-white dark:text-[#111111] dark:border-white/25 dark:hover:bg-[#F7F4F1]"
                      >
                        {sub.ctaLabel}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Clean Stacked Accordion */}
        <div className="flex flex-col gap-3 lg:hidden">
          {subcategories.map((sub, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={sub.title}
                onClick={() => setActiveIndex(idx)}
                className="relative overflow-hidden rounded-[16px] border border-[#111111]/12 dark:border-white/12 bg-[#111111]"
              >
                <img
                  src={sub.photo.src}
                  srcSet={sub.photo.srcSet}
                  sizes="100vw"
                  width={sub.photo.width}
                  height={sub.photo.height}
                  alt={sub.title}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    isActive ? "opacity-75" : "opacity-35"
                  )}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/75 to-black/90"
                />

                <div className="relative z-10 p-6">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                        {sub.index}
                      </span>
                      <span className="type-h3 text-white">{sub.title}</span>
                    </span>
                    <span className="text-xl text-white/80">
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  {isActive && (
                    <div className="mt-5 space-y-5">
                      <p className="type-p2 text-white/85">{sub.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {sub.microDeliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-full border border-white/15 bg-white/12 px-3 py-1.5 text-[12px] font-medium text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <Button
                        href={sub.href}
                        variant="secondary"
                        size="md"
                        showArrow
                        className="border-white/25 bg-white text-[#111111] dark:bg-white dark:text-[#111111]"
                      >
                        {sub.ctaLabel}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
