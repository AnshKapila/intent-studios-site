import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { getProjectsByIndustry } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { ProofBar } from "@/components/sections/ProofBar";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { ClientQuoteCard } from "@/components/sections/ClientQuoteCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingBand } from "@/components/sections/ClosingBand";

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ industry: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };

  return {
    title: `${industry.name} — Who We Help`,
    description: industry.shortDesc,
    alternates: {
      canonical: `${SITE.url}${industry.href}`,
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry: slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const matchingProjects = getProjectsByIndustry(industry.slug);
  const matchingServices = industry.serviceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const heroPhoto =
    industry.slug === "fitness-wellness"
      ? PHOTOS.fitnessGym
      : PHOTOS.cosmeticBottle;

  return (
    <>
      {/* 1. Unified 12-Column Split Hero */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-12 sm:pt-36 sm:pb-16 transition-colors duration-200">
        <div className="intent-container">
          <Link
            href="/who-we-help/"
            className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#52504C] dark:text-[#A3A09A] hover:text-[#111111] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Industries
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                Industry Playbook · {industry.name}
              </p>
              <h1 className="type-h1 text-[#111111] dark:text-white">
                {industry.h1}
              </h1>
              <p className="type-p1 mt-4 max-w-[540px] text-[#52504C] dark:text-[#A3A09A]">
                {industry.intro}
              </p>
              <div className="mt-6">
                <Button href={SITE.primaryCta.href} variant="primary" size="lg" showArrow>
                  {SITE.primaryCta.label}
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
                style={{ objectPosition: heroPhoto.objectPosition ?? "50% 50%" }}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Proof Bar */}
      <ProofBar items={industry.proofBar} />

      {/* 3. Problems in this industry (Full Light/Dark Parity) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container space-y-10">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Buyer Reality</SectionEyebrow>
            <h2 className="type-h2 text-[#111111] dark:text-white">
              What {industry.name.toLowerCase()} founders tell us before we work
              together.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {industry.problems.map((problem, idx) => (
              <div
                key={problem.quote}
                className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-6 sm:p-7 space-y-3"
              >
                <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                  0{idx + 1}
                </span>
                <h3 className="text-[18px] font-semibold leading-[1.35] text-[#111111] dark:text-white">
                  {problem.quote}
                </h3>
                <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                  {problem.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Related Work */}
      <RelatedWorkSection
        projects={matchingProjects}
        eyebrow="Industry Proof"
        heading={`${industry.name} case studies.`}
      />

      {/* 5. Client Quote */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 transition-colors duration-200">
        <div className="intent-container max-w-4xl">
          <ClientQuoteCard {...industry.clientQuote} />
        </div>
      </section>

      {/* 6. Services Used Here — Brand #111111 Charcoal Band */}
      <section className="border-t border-white/10 bg-[#111111] text-white py-16 sm:py-24">
        <div className="intent-container space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="type-p3 inline-flex items-center gap-2.5 text-[#FFD1C2]">
              <span className="h-[1px] w-6 bg-[#F24E1E]" aria-hidden="true" />
              Services used here
            </span>
            <h2 className="type-h2 text-white">
              How we help {industry.name.toLowerCase()} brands{" "}
              <span className="font-editorial font-normal">grow.</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {matchingServices.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col justify-between gap-5 rounded-[16px] border border-white/12 bg-[#181817] p-6 sm:p-7 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[#F24E1E]/60"
              >
                <div className="space-y-2.5">
                  <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                    {service.index}
                  </span>
                  <h3 className="type-h3 text-white transition-colors group-hover:text-[#FFD1C2]">
                    {service.name}
                  </h3>
                  <p className="type-p2 text-[#A3A09A]">{service.outcomeLine}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FFD1C2]">
                  Explore service
                  <ArrowUpRight
                    className="h-4 w-4 text-[#F24E1E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industry FAQ */}
      <FaqSection
        eyebrow="FAQ"
        heading={`${industry.name} questions.`}
        items={industry.faqs}
      />

      {/* 8. Closing Band */}
      <ClosingBand />
    </>
  );
}
