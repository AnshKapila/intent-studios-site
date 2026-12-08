"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { SITE } from "@/data/site";
import { PROJECT_PHOTOS } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { INTENT_EASE } from "@/lib/motion";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  // Scroll-driven fan-out (scrolling down) & fold-in (scrolling up)
  const card1X = useTransform(smoothScroll, [0, 1], [0, -130]);
  const card1Rotate = useTransform(smoothScroll, [0, 1], [0, -8]);
  const card1Y = useTransform(smoothScroll, [0, 1], [0, 28]);

  const card2X = useTransform(smoothScroll, [0, 1], [0, -60]);
  const card2Rotate = useTransform(smoothScroll, [0, 1], [0, -4]);
  const card2Y = useTransform(smoothScroll, [0, 1], [0, 12]);

  const card3Y = useTransform(smoothScroll, [0, 1], [0, -14]);
  const card3Scale = useTransform(smoothScroll, [0, 1], [1, 1.03]);

  const card4X = useTransform(smoothScroll, [0, 1], [0, 60]);
  const card4Rotate = useTransform(smoothScroll, [0, 1], [0, 4]);
  const card4Y = useTransform(smoothScroll, [0, 1], [0, 12]);

  const card5X = useTransform(smoothScroll, [0, 1], [0, 130]);
  const card5Rotate = useTransform(smoothScroll, [0, 1], [0, 8]);
  const card5Y = useTransform(smoothScroll, [0, 1], [0, 28]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-white dark:bg-[#111111] text-[#111111] dark:text-white pt-[72px] transition-colors duration-200"
    >
      {/* Warm corner haze (top-right, adapts softly in dark mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[70px] right-[-80px] h-[580px] w-[560px] dark:opacity-30"
        style={{
          background:
            "radial-gradient(45% 45% at 50% 50%, rgba(255, 209, 194, 0.45) 0%, rgba(255, 255, 255, 0) 100%)",
        }}
      />

      <div className="intent-container relative z-10 flex flex-col items-center pt-12 pb-8 sm:pt-16 sm:pb-12">
        {/* Display H1: Locked .type-h1 (48/56 desktop, 40/48 mobile) — balanced 2-line width */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: INTENT_EASE }}
          className="type-h1 mt-6 max-w-[1120px] text-center text-[#111111] dark:text-white"
        >
          Turn Hesitation into
          <br />
          Customer <span className="font-editorial font-normal">Action.</span>
        </motion.h1>

        {/* Subcopy: Locked .type-p1 */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: INTENT_EASE }}
          className="type-p1 mt-6 max-w-[720px] text-center text-[#52504C] dark:text-[#A3A09A]"
        >
          Strategy, design and AI-powered execution. Built around your business.
          Focused on what happens next.
        </motion.p>

        {/* Unified Forma Kinetic Pill Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: INTENT_EASE }}
          className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <Button
            href={SITE.primaryCta.href}
            variant="primary"
            size="lg"
            showArrow
            className="w-full sm:w-auto"
          >
            {SITE.primaryCta.label}
          </Button>
          <Button
            href={SITE.secondaryCta.href}
            variant="secondary"
            size="lg"
            showArrow
            className="w-full sm:w-auto"
          >
            {SITE.secondaryCta.label}
          </Button>
        </motion.div>

        {/* 5 Clean 1-Second Glance Project Mockup Cards: Stacked-deck entry unfold + scroll-linked fan-out / fold-in */}
        <div className="mt-10 sm:mt-12 w-full">
          <div className="flex items-end justify-center gap-3 overflow-x-auto pb-6 pt-4 px-2 lg:overflow-visible lg:gap-0">
            {/* Mockup 1: Furrytail — D2C Storefront (-7deg) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: card1X, y: card1Y, rotate: card1Rotate }
              }
              className="shrink-0 lg:-mr-6 lg:mb-4 will-change-transform"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 430, y: 18, rotate: 0, scale: 0.88 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: -7, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.34, ease: INTENT_EASE }}
              >
                <Link
                  href="/work/furrytail/"
                  aria-label="Furrytail — D2C Storefront"
                  className="group relative block w-[215px] sm:w-[235px] h-[290px] rounded-[14px] bg-[#E8E4DE] p-2 shadow-[0_14px_34px_rgba(17,17,17,0.1)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-[9px] bg-[#111111]">
                    <div className="flex items-center gap-1 bg-[#1D1C1A] px-2.5 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                    </div>
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={PROJECT_PHOTOS.furrytail.src}
                        width={PROJECT_PHOTOS.furrytail.width}
                        height={PROJECT_PHOTOS.furrytail.height}
                        alt={PROJECT_PHOTOS.furrytail.alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        Furrytail
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Mockup 2: Clickpic — Mobile App & Dashboard (-3deg) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: card2X, y: card2Y, rotate: card2Rotate }
              }
              className="shrink-0 lg:-mr-5 lg:mb-2 z-[5] will-change-transform"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 225, y: 10, rotate: 0, scale: 0.92 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: -3, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.24, ease: INTENT_EASE }}
              >
                <Link
                  href="/work/apex-recovery-lab/"
                  aria-label="Clickpic — Mobile App & Dashboard"
                  className="group relative block w-[235px] sm:w-[260px] h-[335px] rounded-[14px] bg-[#E9E6E1] p-2 shadow-[0_16px_38px_rgba(17,17,17,0.11)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-[9px] bg-[#141413]">
                    <div className="flex items-center justify-center bg-[#1D1C1A] py-1.5">
                      <span className="h-1 w-8 rounded-full bg-white/25" />
                    </div>
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={PROJECT_PHOTOS["apex-recovery-lab"].src}
                        width={PROJECT_PHOTOS["apex-recovery-lab"].width}
                        height={PROJECT_PHOTOS["apex-recovery-lab"].height}
                        alt={PROJECT_PHOTOS["apex-recovery-lab"].alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        Clickpic
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Mockup 3: Centerpiece — Eqologiq Headless D2C (0deg) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: card3Y, scale: card3Scale }
              }
              className="shrink-0 z-20 will-change-transform"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.16, ease: INTENT_EASE }}
              >
                <Link
                  href="/work/kora-botanicals/"
                  aria-label="Eqologiq — Headless E-Commerce"
                  className="group relative block w-[280px] sm:w-[325px] h-[390px] rounded-[16px] bg-[#111111] p-2.5 shadow-[0_24px_56px_rgba(17,17,17,0.24)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-[#1B1A18]">
                    <div className="flex items-center justify-between bg-[#22211F] px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                      </div>
                      <span className="h-1.5 w-16 rounded-full bg-white/15" />
                      <span className="w-6" />
                    </div>
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={PROJECT_PHOTOS["kora-botanicals"].src}
                        width={PROJECT_PHOTOS["kora-botanicals"].width}
                        height={PROJECT_PHOTOS["kora-botanicals"].height}
                        alt={PROJECT_PHOTOS["kora-botanicals"].alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[12px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        Eqologiq
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Mockup 4: The Roadsides — Non-Profit Website (+3deg) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: card4X, y: card4Y, rotate: card4Rotate }
              }
              className="shrink-0 lg:-ml-5 lg:mb-2 z-10 will-change-transform"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -225, y: 10, rotate: 0, scale: 0.92 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: 3, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.24, ease: INTENT_EASE }}
              >
                <Link
                  href="/work/the-roadsides/"
                  aria-label="The Roadsides — Non-Profit Web Platform"
                  className="group relative block w-[235px] sm:w-[260px] h-[335px] rounded-[14px] bg-[#E5D3C3] p-2 shadow-[0_16px_38px_rgba(17,17,17,0.11)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-[9px] bg-[#141413]">
                    <div className="flex items-center gap-1 bg-[#1D1C1A] px-2.5 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                    </div>
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={PROJECT_PHOTOS["the-roadsides"].src}
                        width={PROJECT_PHOTOS["the-roadsides"].width}
                        height={PROJECT_PHOTOS["the-roadsides"].height}
                        alt={PROJECT_PHOTOS["the-roadsides"].alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        The Roadsides
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Mockup 5: Bergaria Luxury — AI Visuals (+7deg) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: card5X, y: card5Y, rotate: card5Rotate }
              }
              className="shrink-0 lg:-ml-6 lg:mb-4 will-change-transform"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -430, y: 18, rotate: 0, scale: 0.88 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: 7, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.34, ease: INTENT_EASE }}
              >
                <Link
                  href="/work/velour-roast/"
                  aria-label="Bergaria Luxury — AI Campaign Visuals"
                  className="group relative block w-[215px] sm:w-[235px] h-[290px] rounded-[14px] bg-[#252720] p-2 shadow-[0_14px_34px_rgba(17,17,17,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[9px] bg-[#161712]">
                    <img
                      src={PROJECT_PHOTOS["velour-roast"].src}
                      width={PROJECT_PHOTOS["velour-roast"].width}
                      height={PROJECT_PHOTOS["velour-roast"].height}
                      alt={PROJECT_PHOTOS["velour-roast"].alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      Bergaria Luxury
                    </span>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
