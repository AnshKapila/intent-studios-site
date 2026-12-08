"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { SITE, HOME_PROOF_BAR } from "@/data/site";
import { PHOTOS } from "@/data/media";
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

        {/* 5 Fanned Concept Preview Cards: Stacked-deck entry unfold + scroll-linked fan-out / fold-in */}
        <div className="mt-10 sm:mt-12 w-full">
          <div className="flex items-end justify-center gap-3 overflow-x-auto pb-6 pt-4 px-2 lg:overflow-visible lg:gap-0">
            {/* Card 1: 01 / Web (-7deg, #D7D4CD) */}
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
                className="w-[215px] sm:w-[235px] h-[290px] rounded-[12px] bg-[#D7D4CD] p-4 flex flex-col justify-between shadow-[0_14px_34px_rgba(17,17,17,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
              >
                <span className="text-[10px] font-normal text-[#111111]">01 / Web</span>
                <div className="my-2.5 flex-1 overflow-hidden rounded-[6px] bg-[#111111]">
                  <img
                    src={PHOTOS.studioNotebook.src}
                    srcSet={PHOTOS.studioNotebook.srcSet}
                    sizes="240px"
                    width={PHOTOS.studioNotebook.width}
                    height={PHOTOS.studioNotebook.height}
                    alt={PHOTOS.studioNotebook.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-[17px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111111]">
                  Built for your next chapter.
                </p>
              </motion.div>
            </motion.div>

            {/* Card 2: Product Dashboard (-3deg, #E9E6E1) */}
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
                className="w-[235px] sm:w-[260px] h-[335px] rounded-[12px] bg-[#E9E6E1] p-5 flex items-center justify-center shadow-[0_16px_38px_rgba(17,17,17,0.09)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
              >
                <div className="h-full w-[178px] rounded-[18px] bg-[#FAFAF8] p-4 flex flex-col justify-between shadow-sm">
                  <div>
                    <p className="text-[18px] font-medium leading-[1.1] tracking-[-0.02em] text-[#111111]">
                      Your day, in focus.
                    </p>
                    <p className="mt-2 text-[9px] uppercase tracking-[0.06em] text-[#52504C]">
                      MONDAY, 24 AUG
                    </p>
                    <div className="mt-3 rounded-[9px] bg-[#111111] p-3">
                      <p className="text-[15px] font-medium leading-[1.2] text-white">
                        Make room
                        <br />
                        for progress.
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-[#E4E1DD] border-t border-[#E4E1DD] text-[9px] text-[#111111]">
                    <div className="py-1.5">Morning flow</div>
                    <div className="py-1.5">Strength session</div>
                    <div className="pt-1.5">A little reflection</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3: Centerpiece Brand Concept (0deg, #111111) */}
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
                className="w-[280px] sm:w-[325px] h-[390px] rounded-[14px] bg-[#111111] p-3 flex flex-col justify-between shadow-[0_24px_56px_rgba(17,17,17,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
              >
                <div className="h-[258px] w-full overflow-hidden rounded-[8px] bg-[#1D1D1D]">
                  <img
                    src={PHOTOS.sunlitLamp.src}
                    srcSet={PHOTOS.sunlitLamp.srcSet}
                    sizes="325px"
                    width={PHOTOS.sunlitLamp.width}
                    height={PHOTOS.sunlitLamp.height}
                    alt={PHOTOS.sunlitLamp.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-3 pb-2 pt-3 space-y-2">
                  <p className="text-[26px] sm:text-[28px] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                    Ideas with
                    <br />a point of view.
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.08em] text-[#A0A0A0]">
                    INTENT STUDIOS / CONCEPT STUDY
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 4: D2C Concept (+3deg, #E5D3C3) */}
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
                className="w-[235px] sm:w-[260px] h-[335px] rounded-[12px] bg-[#E5D3C3] p-3 flex flex-col justify-between shadow-[0_16px_38px_rgba(17,17,17,0.09)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
              >
                <div className="h-[246px] w-full overflow-hidden rounded-[7px] bg-[#D8C2AE]">
                  <img
                    src={PHOTOS.cosmeticBottle.src}
                    srcSet={PHOTOS.cosmeticBottle.srcSet}
                    sizes="260px"
                    width={PHOTOS.cosmeticBottle.width}
                    height={PHOTOS.cosmeticBottle.height}
                    alt={PHOTOS.cosmeticBottle.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-2 pb-1 text-[23px] font-medium leading-[1.2] tracking-[-0.025em] text-[#111111]">
                  Less, but better.
                </p>
              </motion.div>
            </motion.div>

            {/* Card 5: Fitness Concept (+7deg, #252720) */}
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
                className="w-[215px] sm:w-[235px] h-[290px] rounded-[12px] bg-[#252720] p-3 flex flex-col justify-between shadow-[0_14px_34px_rgba(17,17,17,0.14)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
              >
                <div className="h-[180px] w-full overflow-hidden rounded-[6px] bg-[#161712]">
                  <img
                    src={PHOTOS.fitnessGym.src}
                    srcSet={PHOTOS.fitnessGym.srcSet}
                    sizes="240px"
                    width={PHOTOS.fitnessGym.width}
                    height={PHOTOS.fitnessGym.height}
                    alt={PHOTOS.fitnessGym.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-2 pb-1 text-[28px] font-medium leading-[1.02] tracking-[-0.03em] text-white">
                  Find your
                  <br />
                  strong.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

      </div>

      {/* Sitemap Section 3: Theme-Consistent Proof Bar */}
      <div className="border-y border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#181817] transition-colors duration-200">
        <div className="intent-container">
          <dl className="grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_PROOF_BAR.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-l border-[#111111]/10 dark:border-white/10 pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
              >
                <dt className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
                  {item.label}
                </dt>
                <dd className="type-h3 tabular-nums text-[#111111] dark:text-white">
                  {item.value}
                </dd>
                <p className="text-[14px] leading-[22px] text-[#52504C] dark:text-[#A3A09A]">
                  {item.context}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
