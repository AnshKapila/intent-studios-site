import type { Metadata } from "next";
import { Suspense } from "react";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/data/site";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { ClosingBand } from "@/components/sections/ClosingBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore Intent Studios’ 11 case study slots across websites, digital products, brand identity systems, and AI-led content.",
  alternates: {
    canonical: `${SITE.url}/work/`,
  },
};

export default function WorkPage() {
  const heroPhoto = PHOTOS.curatedDesignPortfolioGallery;

  return (
    <>
      {/* 1. Unified 12-Column Split Hero (matches Services overview hero structure) */}
      <section className="bg-[#F7F4F1] pt-28 pb-10 dark:bg-[#181817] sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                Work / Intent Studios
              </p>
              <h1 className="type-h1 max-w-[650px] text-[#111111] dark:text-white">
                Selected work built with{" "}
                <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                  intent.
                </span>
              </h1>
              <p className="type-p1 mt-4 max-w-[560px] text-[#52504C] dark:text-[#A3A09A]">
                Websites, digital products, brand identity systems, and
                art-directed visuals designed to earn trust and convert.
              </p>
              <div className="mt-5">
                <Button href={SITE.primaryCta.href} variant="primary" size="lg" showArrow>
                  Start a project
                </Button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E4DED8] dark:bg-[#262523] lg:col-span-6">
              <img
                src={heroPhoto.src}
                srcSet={heroPhoto.srcSet}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={heroPhoto.width}
                height={heroPhoto.height}
                alt={heroPhoto.alt}
                style={{
                  objectPosition: heroPhoto.objectPosition ?? "50% 50%",
                }}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable Project Grid (Design System Cards + Hover Reveal) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-14 sm:py-20 transition-colors duration-200">
        <div className="intent-container">
          <Suspense
            fallback={
              <div className="h-64 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817]" />
            }
          >
            <WorkFilterGrid />
          </Suspense>
        </div>
      </section>

      {/* 3. NDA / Private Decks Note */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-14 transition-colors duration-200">
        <div className="intent-container">
          <div className="flex flex-col gap-5 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2 max-w-xl">
              <h2 className="type-h3 text-[#111111] dark:text-white">
                Need to see something specific to your category?
              </h2>
              <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                Some client builds live under NDA or in private product decks. Mention your industry on a discovery call and we will walk you through relevant examples live.
              </p>
            </div>
            <Button
              href={SITE.primaryCta.href}
              variant="primary"
              size="md"
              showArrow
              className="shrink-0"
            >
              {SITE.primaryCta.label}
            </Button>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
