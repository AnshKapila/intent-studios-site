"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { getProjectPhoto } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface BrickSlot {
  slug: string;
  spanClass: string;
  badge: string;
  sizes: string;
}

/**
 * Kontra-inspired 3-row unequal brick layout (12-column CSS Grid):
 * - Row 1: 7 / 5 split
 * - Row 2: 5 / 7 mirrored split
 * - Row 3: 12 / 12 full-width showcase
 */
const BRICK_SLOTS: BrickSlot[] = [
  {
    slug: "furrytail",
    spanClass: "lg:col-span-7",
    badge: "E-Commerce",
    sizes: "(max-width: 1023px) 100vw, 58vw",
  },
  {
    slug: "the-roadsides",
    spanClass: "lg:col-span-5",
    badge: "Non-Profit",
    sizes: "(max-width: 1023px) 100vw, 42vw",
  },
  {
    slug: "apex-recovery-lab",
    spanClass: "lg:col-span-5",
    badge: "Product UI/UX",
    sizes: "(max-width: 1023px) 100vw, 42vw",
  },
  {
    slug: "kora-botanicals",
    spanClass: "lg:col-span-7",
    badge: "Headless D2C",
    sizes: "(max-width: 1023px) 100vw, 58vw",
  },
  {
    slug: "ironform-athletics",
    spanClass: "lg:col-span-12",
    badge: "Brand & Web",
    sizes: "100vw",
  },
];

export function WorkShowcaseSection() {
  const bricks = BRICK_SLOTS.map((slot, idx) => {
    const project = getProjectBySlug(slot.slug) ?? PROJECTS[idx];
    return { slot, project };
  }).filter((entry) => Boolean(entry.project));

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-10 sm:space-y-12">
        {/* Header Row: Left heading + Right concise subcopy & CTA */}
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3 max-w-xl">
            <SectionEyebrow>Selected work</SectionEyebrow>
            <h2
              id="selected-work-heading"
              className="type-h2 text-[#111111] dark:text-white"
            >
              Featured{" "}
              <span className="font-editorial font-normal text-[#52504C] dark:text-[#A3A09A]">
                work.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end max-w-md">
            <p className="type-p2 text-[#52504C] dark:text-[#A3A09A] lg:text-right">
              Websites, digital products, and brand systems built for founders
              who refuse to blend in.
            </p>
            <Button href="/work/" variant="secondary" size="md" showArrow>
              View all work
            </Button>
          </div>
        </ScrollReveal>

        {/* Kontra-Inspired Unequal Brick Grid (7/5 -> 5/7 -> 12/12, uniform row height) */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {bricks.map(({ slot, project }) => {
            const photo = getProjectPhoto(project.slug);
            const tagLine = project.tags.slice(0, 2).join(" · ");

            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}/`}
                className={cn(
                  "group relative block h-[380px] sm:h-[440px] lg:h-[520px] w-full overflow-hidden rounded-[16px] bg-[#111111] focus-visible:outline-2 focus-visible:outline-[#F24E1E]",
                  slot.spanClass
                )}
              >
                {/* Full-bleed cover image with smooth 1.05x Kontra hover zoom */}
                <img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes={slot.sizes}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  data-source={photo.source}
                  data-subject={photo.subject}
                  style={{ objectPosition: photo.objectPosition || "50% 50%" }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />

                {/* Dual-end contrast scrim: subtle top protection for chips + deep bottom scrim for title */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(17,17,17,0.44) 0%, rgba(17,17,17,0.06) 28%, rgba(17,17,17,0.2) 56%, rgba(17,17,17,0.9) 100%)",
                  }}
                />

                {/* Top Floating Chips Row (8px Balanced Modern radius, Inter body font) */}
                <div className="absolute inset-x-4 top-4 sm:inset-x-5 sm:top-5 z-10 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-[8px] border border-white/12 bg-[#111111]/60 px-3 py-1.5 text-[11.5px] font-medium leading-none text-[#F7F4F1] backdrop-blur-md">
                    {tagLine}
                  </span>
                  <span className="inline-flex items-center rounded-[8px] bg-[#F7F4F1]/92 px-3 py-1.5 text-[11.5px] font-medium leading-none text-[#111111]">
                    {slot.badge}
                  </span>
                </div>

                {/* Bottom Editorial Caption + Secondary-Style CTA Pill */}
                <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6 z-10 flex flex-wrap items-end justify-between gap-4">
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="block text-[12px] font-medium leading-4 text-white/75">
                      {project.industryLabel}
                    </span>
                    <h3 className="type-h3 text-white">{project.title}</h3>
                  </div>

                  <span className="inline-flex h-[38px] shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 text-[13px] font-medium text-white backdrop-blur-md transition-[background-color,border-color,color] duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#111111]">
                    <span>View project</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
