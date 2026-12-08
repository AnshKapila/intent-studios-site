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

        {/* 5 Real Project Showcase Cards: Stacked-deck entry unfold + scroll-linked fan-out / fold-in */}
        <div className="mt-10 sm:mt-12 w-full">
          <div className="flex items-end justify-center gap-3 overflow-x-auto pb-6 pt-4 px-2 lg:overflow-visible lg:gap-0">
            {/* Card 1: The Forward Org — Consultant Website (-7deg, #D7D4CD) */}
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
                  href="/work/northline-advisory/"
                  className="group w-[215px] sm:w-[235px] h-[290px] rounded-[12px] bg-[#D7D4CD] p-3.5 flex flex-col justify-between shadow-[0_14px_34px_rgba(17,17,17,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <span className="text-[10.5px] font-medium text-[#111111]/75">
                    01 / Consultant Web
                  </span>
                  <div className="my-2.5 flex-1 overflow-hidden rounded-[7px] bg-[#111111]">
                    <img
                      src={PROJECT_PHOTOS["northline-advisory"].src}
                      width={PROJECT_PHOTOS["northline-advisory"].width}
                      height={PROJECT_PHOTOS["northline-advisory"].height}
                      alt={PROJECT_PHOTOS["northline-advisory"].alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111111]">
                      The Forward Org
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.3] text-[#111111]/65">
                      AI advisory brand &amp; lead funnel
                    </p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Card 2: Clickpic — Product & Dashboard Design (-3deg, #E9E6E1) */}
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
                  className="group w-[235px] sm:w-[260px] h-[335px] rounded-[12px] bg-[#E9E6E1] p-3.5 flex flex-col justify-between shadow-[0_16px_38px_rgba(17,17,17,0.09)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <span className="text-[10.5px] font-medium text-[#111111]/75">
                    02 / Product UI/UX
                  </span>
                  <div className="my-2.5 flex-1 overflow-hidden rounded-[8px] bg-[#181817]">
                    <img
                      src={PROJECT_PHOTOS["apex-recovery-lab"].src}
                      width={PROJECT_PHOTOS["apex-recovery-lab"].width}
                      height={PROJECT_PHOTOS["apex-recovery-lab"].height}
                      alt={PROJECT_PHOTOS["apex-recovery-lab"].alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="px-0.5">
                    <p className="text-[19px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111111]">
                      Clickpic
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-[1.35] text-[#52504C]">
                      Mobile app &amp; merchant dashboard
                    </p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Card 3: Centerpiece — Eqologiq Headless D2C Storefront (0deg, #111111) */}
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
                  className="group w-[280px] sm:w-[325px] h-[390px] rounded-[14px] bg-[#111111] p-3.5 flex flex-col justify-between shadow-[0_24px_56px_rgba(17,17,17,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <div className="h-[258px] w-full overflow-hidden rounded-[8px] bg-[#1D1D1D]">
                    <img
                      src={PROJECT_PHOTOS["kora-botanicals"].src}
                      width={PROJECT_PHOTOS["kora-botanicals"].width}
                      height={PROJECT_PHOTOS["kora-botanicals"].height}
                      alt={PROJECT_PHOTOS["kora-botanicals"].alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pb-1.5 pt-3 space-y-1.5">
                    <p className="text-[24px] sm:text-[26px] font-medium leading-[1.1] tracking-[-0.03em] text-white">
                      Eqologiq
                    </p>
                    <p className="text-[12.5px] leading-[1.35] text-white/75">
                      Headless Next.js D2C storefront, brand &amp; SEO
                    </p>
                    <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#FFD1C2]">
                      03 / E-COMMERCE · LIVE CASE STUDY
                    </p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Card 4: Bergaria Luxury — AI Content & Campaign Visuals (+3deg, #E5D3C3) */}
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
                  href="/work/velour-roast/"
                  className="group w-[235px] sm:w-[260px] h-[335px] rounded-[12px] bg-[#E5D3C3] p-3.5 flex flex-col justify-between shadow-[0_16px_38px_rgba(17,17,17,0.09)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <span className="text-[10.5px] font-medium text-[#111111]/75">
                    04 / AI Content
                  </span>
                  <div className="my-2.5 flex-1 overflow-hidden rounded-[8px] bg-[#D8C2AE]">
                    <img
                      src={PROJECT_PHOTOS["velour-roast"].src}
                      width={PROJECT_PHOTOS["velour-roast"].width}
                      height={PROJECT_PHOTOS["velour-roast"].height}
                      alt={PROJECT_PHOTOS["velour-roast"].alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="px-0.5">
                    <p className="text-[19px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111111]">
                      Bergaria Luxury
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-[1.35] text-[#52504C]">
                      AI photoshoot &amp; luxury catalog
                    </p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Card 5: FitYard — Brand Website & Local SEO (+7deg, #252720) */}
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
                  href="/work/ironform-athletics/"
                  className="group w-[215px] sm:w-[235px] h-[290px] rounded-[12px] bg-[#252720] p-3.5 flex flex-col justify-between shadow-[0_14px_34px_rgba(17,17,17,0.14)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <span className="text-[10.5px] font-medium text-white/65">
                    05 / Brand &amp; Web
                  </span>
                  <div className="my-2.5 flex-1 overflow-hidden rounded-[7px] bg-[#161712]">
                    <img
                      src={PROJECT_PHOTOS["ironform-athletics"].src}
                      width={PROJECT_PHOTOS["ironform-athletics"].width}
                      height={PROJECT_PHOTOS["ironform-athletics"].height}
                      alt={PROJECT_PHOTOS["ironform-athletics"].alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="text-[17px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                      FitYard Gym
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.3] text-white/70">
                      Brand website, AI visuals &amp; SEO
                    </p>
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
