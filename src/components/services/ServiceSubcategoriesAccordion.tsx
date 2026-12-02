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
 * Single-line 4-panel horizontal hover accordion following DESIGN.md strictly:
 * - At rest (no hover): all 4 cards have equal width (flex-1) with clear background photography,
 *   .type-h2 number at top, and clean title at bottom.
 * - On hover: hovered card expands (flex-[4.5]) with .type-h2 number, title, summary, compact
 *   8px-radius micro-deliverable chips, and our locked Primary Forma Kinetic Pill <Button>.
 *   The other 3 collapse into vertical strips showing only their .type-h2 number and 90° bottom-to-top heading.
 * - On mouse leave: all 4 cards smoothly return to equal width.
 */
export function ServiceSubcategoriesAccordion({
  serviceShortName,
  intro,
  subcategories,
}: ServiceSubcategoriesAccordionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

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

        {/* Desktop: Single-Row 4-Panel Horizontal Accordion (equal width at rest) */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="hidden lg:flex h-[500px] w-full gap-3"
        >
          {subcategories.map((sub, idx) => {
            const hasHover = hoveredIndex !== null;
            const isExpanded = hoveredIndex === idx;
            const isCollapsed = hasHover && !isExpanded;

            return (
              <div
                key={sub.title}
                tabIndex={0}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                className={cn(
                  "group relative flex h-full min-w-0 cursor-pointer overflow-hidden rounded-[16px]",
                  "border border-[#111111]/12 dark:border-white/12 bg-[#111111]",
                  "transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  isExpanded ? "flex-[4.5]" : isCollapsed ? "flex-[0.8]" : "flex-1"
                )}
              >
                {/* Clear, visible full-bleed background photograph */}
                <img
                  src={sub.photo.src}
                  srcSet={sub.photo.srcSet}
                  sizes="(max-width: 1023px) 100vw, 45vw"
                  width={sub.photo.width}
                  height={sub.photo.height}
                  alt={sub.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: sub.photo.objectPosition || "50% 50%" }}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isExpanded ? "scale-[1.03]" : "scale-100"
                  )}
                />

                {/* Restrained bottom-up gradient scrim — keeps image clearly visible while ensuring crisp text contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isExpanded
                      ? "linear-gradient(180deg, rgba(17,17,17,0.18) 0%, rgba(17,17,17,0.28) 42%, rgba(17,17,17,0.84) 100%)"
                      : isCollapsed
                        ? "linear-gradient(180deg, rgba(17,17,17,0.28) 0%, rgba(17,17,17,0.42) 50%, rgba(17,17,17,0.78) 100%)"
                        : "linear-gradient(180deg, rgba(17,17,17,0.18) 0%, rgba(17,17,17,0.12) 45%, rgba(17,17,17,0.78) 100%)",
                  }}
                />

                {/* RESTING STATE (equal width, no hover active) */}
                <div
                  aria-hidden={hasHover}
                  className={cn(
                    "absolute inset-0 z-10 flex flex-col justify-between p-6",
                    "transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    hasHover ? "pointer-events-none opacity-0" : "opacity-100"
                  )}
                >
                  <span className="type-h2 tabular-nums text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                    {sub.index}
                  </span>

                  <h3 className="type-h3 text-white">{sub.title}</h3>
                </div>

                {/* COLLAPSED STATE (another card is hovered): .type-h2 number at top + 90° vertical bottom-to-top heading */}
                <div
                  aria-hidden={!isCollapsed}
                  className={cn(
                    "absolute inset-0 z-10 flex flex-col items-center justify-between py-6 px-2",
                    "transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isCollapsed
                      ? "opacity-100 delay-100"
                      : "pointer-events-none opacity-0"
                  )}
                >
                  <span className="type-h2 tabular-nums text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                    {sub.index}
                  </span>

                  <span
                    className="whitespace-nowrap text-[19px] font-medium tracking-[-0.02em] text-white select-none"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {sub.title}
                  </span>
                </div>

                {/* EXPANDED STATE (this card is hovered): .type-h2 number + details + compact chips + Primary Forma Kinetic Pill CTA */}
                <div
                  aria-hidden={!isExpanded}
                  className={cn(
                    "relative z-10 flex h-full w-full min-w-[440px] flex-col justify-between p-8",
                    "transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isExpanded
                      ? "opacity-100 translate-y-0 delay-150"
                      : "pointer-events-none opacity-0 translate-y-3"
                  )}
                >
                  {/* Bare H2 number only — no pill, no "Focus area" */}
                  <span className="type-h2 tabular-nums text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                    {sub.index}
                  </span>

                  {/* Bottom content stack */}
                  <div className="space-y-4 max-w-xl">
                    <div className="space-y-2">
                      <h3 className="type-h3 text-white">{sub.title}</h3>
                      <p className="type-p2 text-white/90">{sub.summary}</p>
                    </div>

                    {/* Compact micro-deliverable chips (8px Balanced Modern radius, tight padding) */}
                    <div className="flex flex-wrap gap-1.5">
                      {sub.microDeliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-[8px] border border-white/18 bg-black/35 px-2.5 py-1 text-[11.5px] font-medium leading-none text-white/95 backdrop-blur-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Locked Design System Primary Forma Kinetic Pill Button */}
                    <div className="pt-2">
                      <Button
                        href={sub.href}
                        variant="primary"
                        size="md"
                        showArrow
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
            const isActive = idx === mobileOpenIndex;
            return (
              <div
                key={sub.title}
                onClick={() => setMobileOpenIndex(idx)}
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
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(17,17,17,0.28) 0%, rgba(17,17,17,0.55) 45%, rgba(17,17,17,0.88) 100%)",
                  }}
                />

                <div className="relative z-10 p-6">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="type-h2 tabular-nums text-white">
                        {sub.index}
                      </span>
                      <span className="type-h3 text-white">{sub.title}</span>
                    </span>
                    <span className="text-xl text-white/85">
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  {isActive && (
                    <div className="mt-5 space-y-4">
                      <p className="type-p2 text-white/90">{sub.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {sub.microDeliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-[8px] border border-white/18 bg-black/35 px-2.5 py-1 text-[11.5px] font-medium leading-none text-white/95 backdrop-blur-sm"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="pt-1">
                        <Button
                          href={sub.href}
                          variant="primary"
                          size="md"
                          showArrow
                        >
                          {sub.ctaLabel}
                        </Button>
                      </div>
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
