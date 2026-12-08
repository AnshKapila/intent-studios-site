"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import { PHOTOS, type LocalPhotoAsset } from "@/data/media";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { INTENT_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ShowcaseReel {
  id: string;
  index: string;
  label: string;
  format: string;
  title: string;
  summary: string;
  href: string;
  poster: LocalPhotoAsset;
  accentBg: string;
  accentDarkBg: string;
  badgeClass: string;
  aspectNote: string;
}

const SHOWCASE_REELS: ShowcaseReel[] = [
  {
    id: "ai-ugc-ads",
    index: "01",
    label: "AI Video Ads & UGC",
    format: "9:16 & 16:9 · Conversion Hooks",
    title: "Scroll-stopping ad hooks built for paid & organic feeds.",
    summary:
      "Multi-angle product demos, creator-style UGC variations, and sharp motion typography engineered to hold attention past the first three seconds.",
    href: "/services/ai-content/ai-video-ads-ugc/",
    poster: PHOTOS.sunlitLamp,
    accentBg: "linear-gradient(170deg, #E5EFE9 0%, #F7FBF8 100%)",
    accentDarkBg: "linear-gradient(170deg, #16221C 0%, #121A16 100%)",
    badgeClass: "bg-[#B5D49A] text-[#1E2A14]",
    aspectNote: "00:24 Reel Preview",
  },
  {
    id: "short-drama",
    index: "02",
    label: "AI Short Drama Series",
    format: "Episodic · Story-First",
    title: "Cinematic micro-series that turn viewers into repeat followers.",
    summary:
      "Consistent characters, deliberate pacing, and serialized narrative arcs designed for brands that want organic retention instead of disposable posts.",
    href: "/services/ai-content/ai-short-drama-series/",
    poster: PHOTOS.darkLightTunnel,
    accentBg: "linear-gradient(170deg, #FCE6D4 0%, #FFF8F2 100%)",
    accentDarkBg: "linear-gradient(170deg, #281C14 0%, #1B1511 100%)",
    badgeClass: "bg-[#F4B98A] text-[#3A1E0A]",
    aspectNote: "00:45 Episode Cut",
  },
  {
    id: "talking-head",
    index: "03",
    label: "Motion Talking Head",
    format: "Founder & Consultant Authority",
    title: "Editorial motion graphics layered over founder commentary.",
    summary:
      "Dynamic visual callouts, kinetic typography, and clean B-roll pacing that elevate founder videos into broadcast-grade authority assets.",
    href: "/services/ai-content/ai-talking-head-videos/",
    poster: PHOTOS.studioNotebook,
    accentBg: "linear-gradient(170deg, #E4EDF4 0%, #F7FAFD 100%)",
    accentDarkBg: "linear-gradient(170deg, #151F28 0%, #12181E 100%)",
    badgeClass: "bg-[#9EC7E3] text-[#102636]",
    aspectNote: "00:38 Motion Cut",
  },
  {
    id: "product-visuals",
    index: "04",
    label: "AI Product Visuals",
    format: "Studio Lighting · Zero Reshoots",
    title: "Campaign-ready product motion and tactile launch visuals.",
    summary:
      "Hyper-clean lighting, macro surface detail, and seamless transitions built for D2C launches, hero banners, and storefront conversion.",
    href: "/services/ai-content/ai-product-visuals/",
    poster: PHOTOS.stackedBooks,
    accentBg: "linear-gradient(170deg, #EAE6F5 0%, #F9F8FD 100%)",
    accentDarkBg: "linear-gradient(170deg, #1E1A2A 0%, #16141F 100%)",
    badgeClass: "bg-[#111111] text-white dark:bg-[#F24E1E] dark:text-white",
    aspectNote: "00:18 Product Loop",
  },
];

/**
 * Taffy-inspired editorial Video Style Showcase adapted strictly to Intent Studios'
 * 3-font system (Termina Test, Inter, Instrument Serif) and 4-color pastel/dark tokens.
 */
export function ServiceVideoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const activeReel = SHOWCASE_REELS[activeIndex];

  return (
    <section
      aria-labelledby="video-showcase-heading"
      className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-10">
        {/* Taffy-inspired Centered Editorial Header */}
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center space-y-4">
          <SectionEyebrow>Video &amp; motion style</SectionEyebrow>
          <h2
            id="video-showcase-heading"
            className="type-h2 text-[#111111] dark:text-white"
          >
            Built to be{" "}
            <span className="font-editorial font-normal">watched,</span> not
            scrolled past.
          </h2>
          <p className="type-p2 max-w-[540px] text-[#52504C] dark:text-[#A3A09A]">
            Preview the pacing, motion craft, and visual direction we bring to
            AI video ads, short-form series, and brand launch reels.
          </p>
        </div>

        {/* Main Taffy-Style Video Stage + 4 Color-Coded Format Switcher Cards */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left / Main Cinema Stage (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="group relative flex-1 min-h-[340px] sm:min-h-[430px] overflow-hidden rounded-[16px] border border-[#111111]/12 dark:border-white/12 bg-[#111111] shadow-[0_24px_60px_-24px_rgba(17,17,17,0.35)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReel.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 1.04 }
                  }
                  animate={{
                    opacity: 1,
                    scale: isPlaying && !prefersReducedMotion ? 1.02 : 1,
                  }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.55, ease: INTENT_EASE }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeReel.poster.src}
                    srcSet={activeReel.poster.srcSet}
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    width={activeReel.poster.width}
                    height={activeReel.poster.height}
                    alt={activeReel.title}
                    style={{
                      objectPosition:
                        activeReel.poster.objectPosition ?? "50% 50%",
                    }}
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-[4500ms] ease-out",
                      isPlaying && !prefersReducedMotion
                        ? "scale-[1.07]"
                        : "scale-100"
                    )}
                  />
                  {/* Editorial Dark Gradient Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(17,17,17,0.38) 0%, rgba(17,17,17,0.14) 42%, rgba(17,17,17,0.88) 100%)",
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top Floating Frosted Bar (Taffy Pill Style) */}
              <div className="relative z-10 flex items-center justify-between gap-3 p-5 sm:p-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
                  <span className="tabular-nums text-[#FFD1C2]">
                    {activeReel.index}
                  </span>
                  <span>{activeReel.format}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? "Pause preview motion" : "Play preview motion"}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-[#F24E1E] hover:border-[#F24E1E]"
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? "Unmute preview" : "Mute preview"}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Center Play / Active Indicator */}
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? "Pause showcase" : "Play showcase"}
                  className={cn(
                    "pointer-events-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-300",
                    isPlaying
                      ? "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100"
                      : "opacity-100 scale-100 bg-[#F24E1E] border-[#F24E1E]"
                  )}
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="h-5 w-5 translate-x-[1.5px]" />
                  )}
                </button>
              </div>

              {/* Bottom Caption + Progress Bar + CTA */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 space-y-4">
                <div className="space-y-1.5 max-w-xl">
                  <h3 className="type-h3 text-white">{activeReel.title}</h3>
                  <p className="text-[14px] leading-[21px] text-white/80">
                    {activeReel.summary}
                  </p>
                </div>

                {/* Animated Reel Progress Rail */}
                <div className="flex items-center gap-3">
                  <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/20">
                    <motion.div
                      key={`${activeReel.id}-${isPlaying ? "play" : "pause"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                      transition={{
                        duration: isPlaying && !prefersReducedMotion ? 6 : 0.4,
                        ease: "linear",
                        repeat: isPlaying && !prefersReducedMotion ? Infinity : 0,
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="h-full w-full rounded-full bg-[#F24E1E]"
                    />
                  </div>
                  <span className="tabular-nums text-[11.5px] font-medium text-[#FFD1C2]">
                    {activeReel.aspectNote}
                  </span>
                </div>

                <div className="pt-1">
                  <Button
                    href={activeReel.href}
                    variant="primary"
                    size="md"
                    showArrow
                  >
                    Explore {activeReel.label}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 4 Taffy-Tinted Interactive Format Cards (5 cols) */}
          <div className="lg:col-span-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {SHOWCASE_REELS.map((reel, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPlaying(true);
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={cn(
                    "group relative flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[16px] border p-5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isSelected
                      ? "border-[#111111]/25 dark:border-white/25 -translate-y-0.5 shadow-[0_14px_30px_-14px_rgba(17,17,17,0.18)]"
                      : "border-[#111111]/[0.08] dark:border-white/[0.08] hover:-translate-y-0.5 hover:border-[#111111]/18 dark:hover:border-white/18"
                  )}
                >
                  {/* Light Mode Taffy Gradient */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 dark:opacity-0"
                    style={{ background: reel.accentBg }}
                  />
                  {/* Dark Mode Taffy Gradient */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100"
                    style={{ background: reel.accentDarkBg }}
                  />

                  <div className="relative z-10 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums text-[12px] font-semibold text-[#F24E1E]">
                        {reel.index}
                      </span>
                      <span className="text-[12px] font-medium text-[#52504C] dark:text-[#A3A09A] truncate">
                        {reel.format}
                      </span>
                    </div>
                    <span className="block text-[18px] font-medium leading-[1.25] tracking-[-0.02em] text-[#111111] dark:text-white">
                      {reel.label}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                      isSelected
                        ? "bg-[#F24E1E] text-white"
                        : reel.badgeClass
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
