import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  SITE,
  STUDIO_PRINCIPLES,
  HOME_FIT_LIST,
  PROCESS_STAGE_TIMELINES,
} from "@/data/site";
import { getFeaturedProjects } from "@/data/projects";
import { PHOTOS } from "@/data/media";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { IntentCircleTeaser } from "@/components/sections/IntentCircleTeaser";
import { ClosingBand } from "@/components/sections/ClosingBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Ansh Kapila and the thinking behind Intent Studios — an AI-powered creative and digital product studio built for conversion.",
  alternates: {
    canonical: `${SITE.url}/about/`,
  },
};

export default function AboutPage() {
  const featuredWork = getFeaturedProjects();
  const studioPhoto = PHOTOS.scatteredCard;

  return (
    <>
      {/* 1. Unified 12-Column Split Hero (matches Services & Work hero structure) */}
      <section className="bg-[#F7F4F1] pt-28 pb-10 dark:bg-[#181817] sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                About / Intent Studios
              </p>
              <h1 className="type-h1 max-w-[650px] text-[#111111] dark:text-white">
                Built for teams who want{" "}
                <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                  real leverage.
                </span>
              </h1>
              <p className="type-p1 mt-4 max-w-[560px] text-[#52504C] dark:text-[#A3A09A]">
                We combine sharp design direction, full-stack engineering, and practical AI production workflows to help ambitious businesses look legitimate and convert better.
              </p>
              <div className="mt-5">
                <Button href={SITE.primaryCta.href} variant="primary" size="lg" showArrow>
                  {SITE.primaryCta.label}
                </Button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E4DED8] dark:bg-[#262523] lg:col-span-6">
              <img
                src={studioPhoto.src}
                srcSet={studioPhoto.srcSet}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={studioPhoto.width}
                height={studioPhoto.height}
                alt={studioPhoto.alt}
                style={{
                  objectPosition: studioPhoto.objectPosition ?? "50% 50%",
                }}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Founder Story (Long Version) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#111111] py-20 sm:py-24">
        <div className="intent-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <SectionEyebrow>The Story</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5]">
              Why Intent Studios exists.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">
            {SITE.founder.longStory.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How We Think: Three Principles */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] text-[#111111] py-20 sm:py-24">
        <div className="intent-container space-y-10">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow tone="light">How We Think</SectionEyebrow>
            <h2 className="text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
              Three principles that guide every project.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-[22px] border border-[#111111]/10 bg-white p-7 space-y-3"
              >
                <span className="tabular-nums text-xs font-semibold text-[#F24E1E]">
                  {principle.number}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52504C]">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How We Work + Best Fit / Not a Fit */}
      <HowWeWorkSection
        fitList={HOME_FIT_LIST}
        stageTimelines={PROCESS_STAGE_TIMELINES}
      />

      {/* 5. Related Work */}
      <RelatedWorkSection
        projects={featuredWork}
        eyebrow="Proof of Craft"
        heading="Selected work across industries."
        surface="deep"
      />

      {/* 6. Intent Circle Teaser */}
      <IntentCircleTeaser />

      {/* 7. Closing Band */}
      <ClosingBand />
    </>
  );
}
