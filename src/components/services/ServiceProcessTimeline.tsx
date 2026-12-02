"use client";

import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import type { ServiceProcessStep } from "@/data/service-pages";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/utils";

const STEP_PALETTES = [
  {
    lightBg: "linear-gradient(170deg, #E5EFE9 0%, #F7FBF8 100%)",
    darkBg: "linear-gradient(170deg, #16221C 0%, #121A16 100%)",
    heightClass: "lg:min-h-[296px]",
    arrowBgClass: "bg-[#B5D49A] text-[#1E2A14]",
    scrollSlice: [0.0, 0.38] as [number, number],
    initialOffsetY: 64,
  },
  {
    lightBg: "linear-gradient(170deg, #FCE6D4 0%, #FFF8F2 100%)",
    darkBg: "linear-gradient(170deg, #281C14 0%, #1B1511 100%)",
    heightClass: "lg:min-h-[348px]",
    arrowBgClass: "bg-[#F4B98A] text-[#3A1E0A]",
    scrollSlice: [0.16, 0.56] as [number, number],
    initialOffsetY: 88,
  },
  {
    lightBg: "linear-gradient(170deg, #E4EDF4 0%, #F7FAFD 100%)",
    darkBg: "linear-gradient(170deg, #151F28 0%, #12181E 100%)",
    heightClass: "lg:min-h-[400px]",
    arrowBgClass: "bg-[#9EC7E3] text-[#102636]",
    scrollSlice: [0.32, 0.74] as [number, number],
    initialOffsetY: 112,
  },
  {
    lightBg: "linear-gradient(170deg, #EAE6F5 0%, #F9F8FD 100%)",
    darkBg: "linear-gradient(170deg, #1E1A2A 0%, #16141F 100%)",
    heightClass: "lg:min-h-[452px]",
    arrowBgClass: "bg-[#111111] text-white dark:bg-[#F24E1E] dark:text-white",
    scrollSlice: [0.48, 0.92] as [number, number],
    initialOffsetY: 136,
  },
];

function ProcessStepCard({
  item,
  palette,
  scrollProgress,
}: {
  item: ServiceProcessStep;
  palette: (typeof STEP_PALETTES)[number];
  scrollProgress: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();

  const rawY = useTransform(
    scrollProgress,
    palette.scrollSlice,
    [palette.initialOffsetY, 0]
  );
  const rawOpacity = useTransform(scrollProgress, palette.scrollSlice, [0.15, 1]);

  const y = useSpring(rawY, { stiffness: 130, damping: 24, mass: 0.55 });
  const opacity = useSpring(rawOpacity, { stiffness: 130, damping: 26, mass: 0.5 });

  return (
    <motion.article
      style={prefersReducedMotion ? undefined : { y, opacity }}
      className={cn(
        "group relative flex w-full flex-col justify-between overflow-hidden rounded-[16px]",
        "border border-[#111111]/[0.08] dark:border-white/10",
        "p-6 will-change-transform cursor-default",
        "transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-1.5 hover:border-[#111111]/20 dark:hover:border-white/25 hover:shadow-[0_24px_48px_-16px_rgba(17,17,17,0.22)]",
        palette.heightClass
      )}
    >
      {/* Resting Muted Multi-Hue gradient — Light Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:opacity-0 group-hover:opacity-0"
        style={{ background: palette.lightBg }}
      />

      {/* Resting Muted Multi-Hue gradient — Dark Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:opacity-100 dark:group-hover:opacity-0"
        style={{ background: palette.darkBg }}
      />

      {/* Hover background studio photograph + contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
      >
        <img
          src={item.photo.src}
          srcSet={item.photo.srcSet}
          sizes="(max-width: 1023px) 100vw, 25vw"
          width={item.photo.width}
          height={item.photo.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/60 to-black/38" />
      </div>

      {/* Top Row: Step Number + Italic Timeline */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="tabular-nums text-[40px] font-medium leading-none tracking-[-0.045em] text-[#111111] dark:text-white transition-colors duration-300 group-hover:text-white">
          {item.step}
        </span>
        <span className="font-editorial pt-1 text-[20px] font-normal leading-[1.2] tracking-[-0.01em] text-[#52504C] dark:text-[#A3A09A] transition-colors duration-300 group-hover:text-white/85">
          {item.timeline}
        </span>
      </div>

      {/* Bottom Content Stack */}
      <div className="relative z-10 mt-10 flex flex-col gap-4">
        <div className="space-y-2">
          <h3 className="type-h3 text-[#111111] dark:text-white transition-colors duration-300 group-hover:text-white">
            {item.title}
          </h3>
          <p className="type-p2 text-[#52504C] dark:text-[#A3A09A] transition-colors duration-300 group-hover:text-white/85">
            {item.summary}
          </p>
        </div>

        <div className="pt-1">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-transparent bg-white dark:bg-[#1F1E1C] py-[6px] pl-[7px] pr-[13px]",
              "text-[12.5px] font-medium leading-none text-[#111111] dark:text-white",
              "shadow-[0_1px_2px_rgba(0,0,0,0.05),0_10px_24px_rgba(0,0,0,0.07)] dark:shadow-none",
              "transition-all duration-300",
              "group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white group-hover:backdrop-blur-md group-hover:shadow-none"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                palette.arrowBgClass,
                "group-hover:bg-[#F24E1E] group-hover:text-white"
              )}
            >
              <ArrowUp className="h-3 w-3 stroke-[2.4]" />
            </span>
            <span>{item.milestone}</span>
          </span>
        </div>
      </div>
    </motion.article>
  );
}

interface ServiceProcessTimelineProps {
  serviceName: string;
  timeline: string;
  intro: string;
  steps: ServiceProcessStep[];
}

export function ServiceProcessTimeline({
  serviceName,
  timeline,
  intro,
  steps,
}: ServiceProcessTimelineProps) {
  const staircaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: staircaseRef,
    offset: ["start 0.92", "center 0.52"],
  });

  return (
    <section
      aria-labelledby="service-process-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4 max-w-2xl">
            <SectionEyebrow>{`Process timeline · ${timeline}`}</SectionEyebrow>
            <h2
              id="service-process-heading"
              className="type-h2 text-[#111111] dark:text-white"
            >
              How {serviceName.toLowerCase()}{" "}
              <span className="font-editorial font-normal">ships.</span>
            </h2>
            <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">{intro}</p>
          </div>
        </div>

        <div
          ref={staircaseRef}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
        >
          {steps.map((step, idx) => (
            <ProcessStepCard
              key={step.step}
              item={step}
              palette={STEP_PALETTES[idx] ?? STEP_PALETTES[0]}
              scrollProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
