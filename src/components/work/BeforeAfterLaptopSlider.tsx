"use client";

import { useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/utils";

export interface BeforeAfterConfig {
  /** Optional real screenshot of the older design (left side). If omitted, renders a clean legacy desktop wireframe preview. */
  beforeImage?: string;
  beforeAlt?: string;
  /** Redesigned desktop screenshot (right side). */
  afterImage: string;
  afterAlt: string;
  /** Domain shown in the laptop browser address bar */
  domainLabel: string;
  /** Short headline summarizing the transformation */
  heading?: string;
  /** Short bullet notes shown in the legacy placeholder when no beforeImage is uploaded yet */
  beforePainPoints?: string[];
}

export function BeforeAfterLaptopSlider({
  config,
  projectTitle,
}: {
  config: BeforeAfterConfig;
  projectTitle: string;
}) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    }
  };

  return (
    <section
      aria-labelledby="before-after-heading"
      className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 sm:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Before vs. After</SectionEyebrow>
            <h2
              id="before-after-heading"
              className="type-h2 text-[#111111] dark:text-white"
            >
              {config.heading ?? (
                <>
                  The desktop{" "}
                  <span className="font-editorial font-normal">redesign.</span>
                </>
              )}
            </h2>
          </div>
          <p className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
            Drag left or right · Before (left) vs. After (right)
          </p>
        </div>

        {/* Realistic Laptop Illustration Shell */}
        <div className="mx-auto w-full max-w-[1040px] px-2 sm:px-6">
          {/* Laptop Screen Lid */}
          <div className="relative rounded-t-[18px] sm:rounded-t-[26px] border border-[#2E2D2B] bg-[#141413] p-[10px] sm:p-[14px] pb-[12px] sm:pb-[16px] shadow-[0_36px_80px_-28px_rgba(17,17,17,0.45)]">
            {/* Webcam Dot */}
            <div
              aria-hidden="true"
              className="mx-auto mb-2 sm:mb-2.5 flex items-center justify-center"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#2C2B29] ring-1 ring-white/10" />
            </div>

            {/* Desktop Browser Chrome + 16:10 Screen Viewport */}
            <div className="overflow-hidden rounded-[8px] sm:rounded-[10px] border border-white/10 bg-[#111111]">
              {/* Subtle Desktop Browser Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#1C1B1A] px-3 py-2 sm:px-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                </div>
                <div className="rounded-full bg-white/[0.06] px-3 py-0.5 text-[11px] font-medium text-white/65 tracking-[0.01em]">
                  {config.domainLabel}
                </div>
                <div className="w-10" aria-hidden="true" />
              </div>

              {/* Interactive Before / After Comparison Stage (16:10 Desktop Ratio) */}
              <div
                ref={stageRef}
                role="slider"
                tabIndex={0}
                aria-label={`Before and after desktop redesign comparison for ${projectTitle}`}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[16/10] w-full cursor-ew-resize select-none touch-none overflow-hidden bg-[#111111] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F24E1E]"
              >
                {/* RIGHT SIDE LAYER: AFTER (Redesigned Website — Full Width Underneath) */}
                <div className="absolute inset-0">
                  <img
                    src={config.afterImage}
                    alt={config.afterAlt}
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* LEFT SIDE LAYER: BEFORE (Previous Design — Clipped from Right) */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: `inset(0 ${100 - position}% 0 0)`,
                  }}
                >
                  {config.beforeImage ? (
                    <img
                      src={config.beforeImage}
                      alt={config.beforeAlt ?? `${projectTitle} previous website design`}
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    /* Honest, clean Legacy Desktop Preview until real before screenshot is added */
                    <div className="flex h-full w-full flex-col justify-between bg-[#E7E4DF] p-6 sm:p-10 text-[#111111]">
                      {/* Legacy Nav Skeleton */}
                      <div className="flex items-center justify-between border-b border-[#111111]/12 pb-4">
                        <div className="flex items-center gap-2.5">
                          <span className="h-5 w-5 rounded-[4px] bg-[#111111]/20" />
                          <span className="text-[13px] font-semibold text-[#111111]/65">
                            {projectTitle} (Previous)
                          </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-4">
                          <span className="h-2 w-12 rounded-full bg-[#111111]/15" />
                          <span className="h-2 w-12 rounded-full bg-[#111111]/15" />
                          <span className="h-2 w-14 rounded-full bg-[#111111]/15" />
                        </div>
                      </div>

                      {/* Legacy Layout Issues Summary */}
                      <div className="my-auto max-w-md space-y-4">
                        <span className="inline-block rounded-[6px] border border-[#111111]/15 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-[#52504C]">
                          Previous Website · Before Redesign
                        </span>
                        <div className="space-y-2">
                          <div className="h-4 w-4/5 rounded bg-[#111111]/18" />
                          <div className="h-4 w-3/5 rounded bg-[#111111]/14" />
                        </div>
                        {config.beforePainPoints && config.beforePainPoints.length > 0 && (
                          <ul className="space-y-2 pt-2 text-[12.5px] sm:text-[13.5px] leading-[1.45] text-[#52504C]">
                            {config.beforePainPoints.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]/35" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Legacy Footer Skeleton */}
                      <div className="flex items-center justify-between border-t border-[#111111]/10 pt-3 text-[11px] text-[#7C756D]">
                        <span>Legacy Desktop Layout</span>
                        <span>Slide right to reveal redesign →</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Top-Left "Before" Pill */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-md transition-opacity duration-200",
                    position < 16 ? "opacity-0" : "opacity-100"
                  )}
                >
                  Before
                </span>

                {/* Top-Right "After" Pill */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-10 rounded-full border border-[#F24E1E]/40 bg-[#F24E1E] px-3 py-1 text-[11.5px] font-medium text-white shadow-sm transition-opacity duration-200",
                    position > 84 ? "opacity-0" : "opacity-100"
                  )}
                >
                  After
                </span>

                {/* Vertical Divider Rail + Draggable Circular Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${position}%` }}
                  className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center"
                >
                  <div className="h-full w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" />
                  <div
                    className={cn(
                      "absolute flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-white bg-[#F24E1E] text-white shadow-[0_8px_24px_rgba(0,0,0,0.38)] transition-transform duration-150",
                      isDragging ? "scale-110" : "scale-100"
                    )}
                  >
                    <ChevronLeft className="h-4 w-4 -mr-1" />
                    <ChevronRight className="h-4 w-4 -ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Realistic Laptop Aluminum Base / Hinge Deck */}
          <div className="relative mx-auto w-[106%] -ml-[3%]">
            <div className="relative h-[14px] sm:h-[20px] w-full rounded-b-[14px] sm:rounded-b-[18px] rounded-t-[2px] border-x border-b border-[#111111]/15 dark:border-white/10 bg-gradient-to-b from-[#DFDDD9] via-[#EAE8E4] to-[#BDBAB4] dark:from-[#2C2B29] dark:via-[#3A3936] dark:to-[#1F1E1C] shadow-[0_18px_36px_-12px_rgba(17,17,17,0.32)]">
              {/* Centered Laptop Opening Thumb Notch */}
              <div
                aria-hidden="true"
                className="mx-auto h-[4px] sm:h-[5px] w-[14%] rounded-b-full bg-[#B7B4AE] dark:bg-[#191817] shadow-inner"
              />
            </div>
            {/* Soft Ground Shadow */}
            <div
              aria-hidden="true"
              className="mx-auto mt-1 h-2.5 w-[88%] rounded-full bg-black/15 dark:bg-black/45 blur-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
