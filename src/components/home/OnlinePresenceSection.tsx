"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { SITE } from "@/data/site";
import { PHOTOS, PROJECT_PHOTOS, type LocalPhotoAsset } from "@/data/media";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface PresenceChannel {
  index: string;
  platform: string;
  handle: string;
  role: string;
  summary: string;
  href: string;
  cta: string;
  lightBg: string;
  darkBg: string;
  badgeClass: string;
  photo: LocalPhotoAsset;
  scrollSlice: [number, number];
  initialOffsetY: number;
}

/**
 * Adapted directly from the Taffy 4-Column Interactive Color-Card reference structure
 * (same scroll-linked staggered entry + hover photo reveal + floating action pill system
 * as HowWeWorkSection, tailored for Intent Studios' 4 online presence platforms).
 */
const PRESENCE_CHANNELS: PresenceChannel[] = [
  {
    index: "01",
    platform: "Instagram",
    handle: SITE.founder.instagramHandle,
    role: "Visual Content Engine",
    summary:
      "Short-form design teardowns, AI visual experiments, and before-versus-after reels showing how we think.",
    href: SITE.founder.instagram,
    cta: "Follow on Instagram",
    lightBg: "linear-gradient(170deg, #E5EFE9 0%, #F7FBF8 100%)",
    darkBg: "linear-gradient(170deg, #16221C 0%, #121A16 100%)",
    badgeClass: "bg-[#B5D49A] text-[#1E2A14]",
    photo: PROJECT_PHOTOS["velour-roast"],
    scrollSlice: [0.0, 0.42],
    initialOffsetY: 56,
  },
  {
    index: "02",
    platform: "LinkedIn",
    handle: SITE.founder.linkedinHandle,
    role: "Founder Playbooks",
    summary:
      "Conversion breakdowns, product UX lessons, and honest studio notes written directly for founders and operators.",
    href: SITE.founder.linkedin,
    cta: "Connect on LinkedIn",
    lightBg: "linear-gradient(170deg, #FCE6D4 0%, #FFF8F2 100%)",
    darkBg: "linear-gradient(170deg, #281C14 0%, #1B1511 100%)",
    badgeClass: "bg-[#F4B98A] text-[#3A1E0A]",
    photo: PROJECT_PHOTOS["northline-advisory"],
    scrollSlice: [0.14, 0.56],
    initialOffsetY: 74,
  },
  {
    index: "03",
    platform: "Contra",
    handle: "contra.com/anshkapila",
    role: "Verified Studio Profile",
    summary:
      "Explore scoped project packages, verified client deliveries, and direct commission availability on Contra.",
    href: SITE.founder.contra,
    cta: "View Contra Profile",
    lightBg: "linear-gradient(170deg, #E4EDF4 0%, #F7FAFD 100%)",
    darkBg: "linear-gradient(170deg, #151F28 0%, #12181E 100%)",
    badgeClass: "bg-[#9EC7E3] text-[#102636]",
    photo: PROJECT_PHOTOS["kora-botanicals"],
    scrollSlice: [0.28, 0.7],
    initialOffsetY: 92,
  },
  {
    index: "04",
    platform: "Dribbble",
    handle: "dribbble.com/anshkapila",
    role: "Craft & UI Shots",
    summary:
      "Curated interface shots, interaction studies, brand explorations, and visual systems straight from our Figma files.",
    href: SITE.founder.dribbble,
    cta: "Explore Dribbble",
    lightBg: "linear-gradient(170deg, #EAE6F5 0%, #F9F8FD 100%)",
    darkBg: "linear-gradient(170deg, #1E1A2A 0%, #16141F 100%)",
    badgeClass: "bg-[#111111] text-white dark:bg-[#F24E1E] dark:text-white",
    photo: PHOTOS.darkLightTunnel,
    scrollSlice: [0.42, 0.86],
    initialOffsetY: 110,
  },
];

function PresenceCard({
  channel,
  scrollProgress,
}: {
  channel: PresenceChannel;
  scrollProgress: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();

  const rawY = useTransform(
    scrollProgress,
    channel.scrollSlice,
    [channel.initialOffsetY, 0]
  );
  const rawOpacity = useTransform(scrollProgress, channel.scrollSlice, [0.18, 1]);

  const y = useSpring(rawY, { stiffness: 130, damping: 24, mass: 0.55 });
  const opacity = useSpring(rawOpacity, { stiffness: 130, damping: 26, mass: 0.5 });

  return (
    <motion.a
      href={channel.href}
      target="_blank"
      rel="noopener noreferrer"
      style={prefersReducedMotion ? undefined : { y, opacity }}
      className={cn(
        "group relative flex min-h-[320px] lg:min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[16px]",
        "border border-[#111111]/[0.08] dark:border-white/10 p-6 will-change-transform",
        "transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-1.5 hover:border-[#111111]/20 dark:hover:border-white/25 hover:shadow-[0_24px_48px_-16px_rgba(17,17,17,0.22)]",
        "focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
      )}
    >
      {/* Resting Light Gradient */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:opacity-0 group-hover:opacity-0"
        style={{ background: channel.lightBg }}
      />
      {/* Resting Dark Gradient */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:opacity-100 dark:group-hover:opacity-0"
        style={{ background: channel.darkBg }}
      />

      {/* Hover Full-Bleed Visual Reveal + Dark Contrast Scrim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
      >
        <img
          src={channel.photo.src}
          width={channel.photo.width}
          height={channel.photo.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/62 to-black/38" />
      </span>

      {/* Top Row: Index + Role */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="tabular-nums text-[36px] font-medium leading-none tracking-[-0.045em] text-[#111111] dark:text-[#F5F5F5] transition-colors duration-300 group-hover:text-white">
          {channel.index}
        </span>
        <span className="font-editorial pt-1 text-[17px] font-normal leading-[1.2] text-[#6F6F6F] dark:text-[#A3A09A] transition-colors duration-300 group-hover:text-white/85">
          {channel.role}
        </span>
      </div>

      {/* Bottom Stack: Platform Title + Handle + Summary + Floating Taffy Pill */}
      <div className="relative z-10 mt-10 flex flex-col gap-4">
        <div className="space-y-1.5">
          <h3 className="type-h3 text-[#111111] dark:text-white transition-colors duration-300 group-hover:text-white">
            {channel.platform}
          </h3>
          <p className="text-[12.5px] font-medium text-[#7C756D] dark:text-[#A3A09A] transition-colors duration-300 group-hover:text-[#FFD1C2]">
            {channel.handle}
          </p>
          <p className="pt-1 text-[14px] leading-[1.55] text-[#52504C] dark:text-[#A3A09A] transition-colors duration-300 group-hover:text-white/85">
            {channel.summary}
          </p>
        </div>

        <div className="pt-1">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-transparent bg-white dark:bg-[#1C1C1C] py-[6px] pl-[7px] pr-[13px]",
              "text-[12.5px] font-medium leading-none text-[#1E1E1E] dark:text-[#F5F5F5]",
              "shadow-[0_1px_2px_rgba(0,0,0,0.05),0_10px_24px_rgba(0,0,0,0.07)] dark:shadow-none",
              "transition-all duration-300",
              "group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white group-hover:backdrop-blur-md group-hover:shadow-none"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                channel.badgeClass,
                "group-hover:bg-[#F24E1E] group-hover:text-white"
              )}
            >
              <ArrowUpRight className="h-3 w-3 stroke-[2.4]" />
            </span>
            <span>{channel.cta}</span>
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export function OnlinePresenceSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 0.92", "center 0.55"],
  });

  return (
    <section
      aria-labelledby="online-presence-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container">
        {/* Taffy-Inspired Centered Editorial Header */}
        <ScrollReveal className="mx-auto flex max-w-[740px] flex-col items-center text-center">
          <SectionEyebrow>Our content engine</SectionEyebrow>
          <h2
            id="online-presence-heading"
            className="type-h2 mt-4 text-[#111111] dark:text-white"
          >
            Where we share work &amp;{" "}
            <span className="font-editorial font-normal">
              knowledge in public.
            </span>
          </h2>
          <p className="type-p2 mt-4 max-w-[540px] text-[#52504C] dark:text-[#A3A09A]">
            Follow our teardowns, UI craft, and conversion frameworks across the
            platforms where we publish every week.
          </p>
        </ScrollReveal>

        {/* Taffy 4-Column Interactive Scroll-Staggered Card Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRESENCE_CHANNELS.map((channel) => (
            <PresenceCard
              key={channel.platform}
              channel={channel}
              scrollProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
