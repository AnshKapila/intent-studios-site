import Link from "next/link";
import { ArrowLeft, Check, XCircle } from "lucide-react";
import type { SubServicePageData } from "@/data/sub-services";
import { SERVICE_TOOL_LOGOS } from "@/data/service-tools";
import { getProjectsByService } from "@/data/projects";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { ServiceLogoMarquee } from "@/components/services/ServiceLogoMarquee";
import { ServiceContactForm } from "@/components/services/ServiceContactForm";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { FaqSection } from "@/components/sections/FaqSection";

/**
 * Shortened, design-system-compliant Secondary Service Page template
 * strictly adhering to our 3-font system (Termina Test, Inter, Instrument Serif),
 * 8/12/16px radii, and clean light/dark parity.
 */
export function SubServiceTemplate({ data }: { data: SubServicePageData }) {
  const matchingProjects = getProjectsByService(data.parentSlug).slice(0, 2);

  return (
    <>
      {/* 1. Unified 12-Column Split Hero */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 transition-colors duration-200">
        <div className="intent-container">
          <Link
            href={`/services/${data.parentSlug}/`}
            className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#52504C] dark:text-[#A3A09A] hover:text-[#111111] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to {data.parentName}
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                {data.name} · {data.timeline}
              </p>
              <h1 className="type-h1 text-[#111111] dark:text-white">
                {data.h1}
              </h1>
              <p className="type-p1 mt-4 max-w-[560px] text-[#52504C] dark:text-[#A3A09A]">
                {data.intro}
              </p>
              {data.proofLabel && (
                <p className="type-p3 mt-4 text-[#7C756D] dark:text-[#A3A09A]">
                  {data.proofLabel}
                </p>
              )}
              <div className="mt-6">
                <Button href="#service-contact" variant="primary" size="lg" showArrow>
                  {SITE.primaryCta.label}
                </Button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E4DED8] dark:bg-[#262523] lg:col-span-6">
              <img
                src={data.photo.src}
                srcSet={data.photo.srcSet}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={data.photo.width}
                height={data.photo.height}
                alt={data.photo.alt}
                style={{ objectPosition: data.photo.objectPosition ?? "50% 50%" }}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Single-Line Tool & Craft Marquee */}
      <ServiceLogoMarquee
        items={SERVICE_TOOL_LOGOS[data.parentSlug]}
        ariaLabel={`${data.name} tools and craft`}
      />

      {/* 3. Three Core Highlights + Included Deliverables + Honest Scope Fit */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-20 transition-colors duration-200">
        <div className="intent-container space-y-12">
          <div className="max-w-2xl space-y-3">
            <SectionEyebrow>What you get</SectionEyebrow>
            <h2 className="type-h2 text-[#111111] dark:text-white">
              Focused scope, built for{" "}
              <span className="font-editorial font-normal">results.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {data.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 space-y-3"
              >
                <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                  0{idx + 1}
                </span>
                <h3 className="type-h3 text-[#111111] dark:text-white">
                  {item.title}
                </h3>
                <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Optional Extra Section (Maintenance Tiers, Logo Inside Identity, Local Categories) */}
          {data.extraSection && (
            <div className="space-y-6 pt-4">
              <div className="max-w-2xl space-y-2">
                <SectionEyebrow>{data.extraSection.eyebrow}</SectionEyebrow>
                <h2 className="type-h2 text-[#111111] dark:text-white">
                  {data.extraSection.heading}
                </h2>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {data.extraSection.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 space-y-2.5"
                  >
                    <h3 className="type-h3 text-[#111111] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compact Deliverables + 3-Step Delivery Strip */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-7 space-y-4">
              <SectionEyebrow>Included</SectionEyebrow>
              <ul className="space-y-3">
                {data.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] font-medium text-[#111111] dark:text-white"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#F24E1E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-7 space-y-5">
              <SectionEyebrow>{`How it ships · ${data.timeline}`}</SectionEyebrow>
              <div className="grid gap-5 sm:grid-cols-3">
                {data.steps.map((s) => (
                  <div key={s.step} className="space-y-1.5">
                    <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                      {s.step}
                    </span>
                    <h3 className="text-[16px] font-semibold text-[#111111] dark:text-white">
                      {s.title}
                    </h3>
                    <p className="text-[14px] leading-[21px] text-[#52504C] dark:text-[#A3A09A]">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Honest Scope Fit / Not a Fit Row */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111111] dark:text-white">
                <Check className="h-4 w-4 text-[#F24E1E]" aria-hidden="true" />
                <span>Built for</span>
              </div>
              <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                {data.whoItIsFor}
              </p>
            </div>
            <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111111] dark:text-white">
                <XCircle className="h-4 w-4 text-[#7C756D]" aria-hidden="true" />
                <span>Not a fit</span>
              </div>
              <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                {data.notAFit}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Related Work */}
      {matchingProjects.length > 0 && (
        <RelatedWorkSection
          projects={matchingProjects}
          eyebrow="Relevant Work"
          heading={`Selected ${data.parentName.toLowerCase()} work.`}
          surface="deep"
        />
      )}

      {/* 5. Compact FAQ */}
      <FaqSection
        eyebrow="FAQ"
        heading={`Questions about ${data.name.toLowerCase()}.`}
        intro="Scope, turnaround, and how we deliver."
        items={data.faqs}
      />

      {/* 6. Inline Multi-Service Contact Form */}
      <ServiceContactForm defaultServiceSlug={data.parentSlug} />
    </>
  );
}
