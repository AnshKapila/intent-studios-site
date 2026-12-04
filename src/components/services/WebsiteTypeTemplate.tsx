import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import type { WebsiteTypePageData } from "@/data/services";
import { SERVICE_TOOL_LOGOS } from "@/data/service-tools";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { ServiceLogoMarquee } from "@/components/services/ServiceLogoMarquee";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingBand } from "@/components/sections/ClosingBand";

export function WebsiteTypeTemplate({ data }: { data: WebsiteTypePageData }) {
  const matchingProjects = PROJECTS.filter((p) =>
    data.matchingProjectSlugs.includes(p.slug)
  );

  return (
    <>
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-12 sm:pt-36 sm:pb-16 transition-colors duration-200">
        <div className="intent-container max-w-4xl space-y-5">
          <Link
            href="/services/website-design/"
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#52504C] dark:text-[#A3A09A] hover:text-[#111111] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Website Design &amp; Build
          </Link>

          <p className="text-[13px] font-medium leading-5 text-[#F24E1E]">
            {data.name} · {data.timeline}
          </p>

          <h1 className="type-h1 text-[#111111] dark:text-white">
            {data.h1}
          </h1>
          <p className="type-p1 max-w-2xl text-[#52504C] dark:text-[#A3A09A]">
            {data.intro}
          </p>

          <div className="pt-2">
            <Button href={SITE.primaryCta.href} variant="primary" size="lg" showArrow>
              {SITE.primaryCta.label}
            </Button>
          </div>
        </div>
      </section>

      {/* Single-Line Tool & Platform Logo Marquee */}
      <ServiceLogoMarquee
        items={SERVICE_TOOL_LOGOS["website-design"]}
        ariaLabel={`${data.name} tools and platforms`}
      />

      {/* What is different about this type */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#111111] py-20">
        <div className="intent-container space-y-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5]">
            What makes {data.name.toLowerCase()} different.
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {data.whatsDifferent.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#181817] p-6 space-y-2.5"
              >
                <span className="tabular-nums text-xs font-semibold text-[#F24E1E]">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold text-[#111111] dark:text-[#F5F5F5]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof: Two matching projects */}
      <RelatedWorkSection
        projects={matchingProjects}
        eyebrow="Matching Proof"
        heading={`Recent ${data.slug === "ecommerce" ? "e-commerce" : "business site"} case studies.`}
        surface="deep"
      />

      {/* Process & Timeline */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#181817] py-16 sm:py-20">
        <div className="intent-container grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <SectionEyebrow>Process &amp; Timeline</SectionEyebrow>
            <h2 className="text-2xl font-semibold text-[#111111] dark:text-[#F5F5F5]">
              Built to ship in {data.timeline}.
            </h2>
          </div>
          <ul className="lg:col-span-8 space-y-3">
            {data.processNotes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3.5 rounded-2xl border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#111111] p-5 text-sm sm:text-base text-[#111111] dark:text-[#F5F5F5]/90"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F24E1E]" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection heading={`${data.name} FAQ`} items={data.faqs} />
      <ClosingBand />
    </>
  );
}
