import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SERVICE_PAGE_CONFIGS } from "@/data/service-pages";
import { getProjectsByService } from "@/data/projects";
import { getProjectPhoto } from "@/data/media";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { ServiceVisualGallery } from "@/components/services/ServiceVisualGallery";
import { ServiceProcessTimeline } from "@/components/services/ServiceProcessTimeline";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingBand } from "@/components/sections/ClosingBand";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.name,
    description: service.summary,
    alternates: {
      canonical: `${SITE.url}${service.href}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const config = SERVICE_PAGE_CONFIGS[service.slug];
  const matchingProjects = getProjectsByService(service.slug).slice(0, 4);
  const relatedServices = service.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* 01 · Split Visual Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-[#111111] pt-28 pb-16 lg:pt-36 lg:pb-24 transition-colors duration-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[80px] right-[-80px] h-[520px] w-[520px] dark:opacity-25"
          style={{
            background:
              "radial-gradient(45% 45% at 50% 50%, rgba(255, 209, 194, 0.45) 0%, rgba(255, 255, 255, 0) 100%)",
          }}
        />

        <div className="intent-container relative z-10">
          <Link
            href="/services/"
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#52504C] dark:text-[#A3A09A] hover:text-[#111111] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <SectionEyebrow>{service.name}</SectionEyebrow>
                <span className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                  · {service.timeline}
                </span>
              </div>

              <h1 className="type-h1 text-[#111111] dark:text-white">
                {service.heroTitle}
              </h1>

              <p className="type-p1 max-w-xl text-[#52504C] dark:text-[#A3A09A]">
                {service.heroIntro}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  href={SITE.primaryCta.href}
                  variant="primary"
                  size="lg"
                  showArrow
                >
                  {SITE.primaryCta.label}
                </Button>
                <Button
                  href={`/work/?service=${service.slug}`}
                  variant="secondary"
                  size="lg"
                  showArrow
                >
                  See {service.shortName} Work
                </Button>
              </div>

              <p className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                {config.frictionLine}
              </p>
            </div>

            {/* Right Editorial Hero Visual Frame (6 cols) */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#181817]">
                <img
                  src={config.heroPhoto.src}
                  srcSet={config.heroPhoto.srcSet}
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  width={config.heroPhoto.width}
                  height={config.heroPhoto.height}
                  alt={config.heroPhoto.alt}
                  loading="eager"
                  decoding="async"
                  style={{
                    objectPosition: config.heroPhoto.objectPosition || "50% 50%",
                  }}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-6">
                  <div className="space-y-1">
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11.5px] font-medium text-[#FFD1C2] backdrop-blur-md">
                      {config.heroBadge}
                    </span>
                    <p className="text-[15px] font-medium text-white">
                      {config.heroCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Service Proof & Tool Stack Strip */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-10 transition-colors duration-200">
        <div className="intent-container space-y-8">
          <dl className="grid gap-6 sm:grid-cols-3">
            {service.proofBar.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-l border-[#111111]/12 dark:border-white/12 pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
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

          <div className="flex flex-wrap items-center gap-2 border-t border-[#111111]/10 dark:border-white/10 pt-6">
            <span className="type-p3 mr-2 text-[#7C756D] dark:text-[#A3A09A]">
              Core stack &amp; standards:
            </span>
            {config.stackTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-[#111111]/10 dark:border-white/12 bg-white dark:bg-[#1F1E1C] px-3.5 py-1.5 text-[12.5px] font-medium text-[#111111] dark:text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · Sub-Categories We Work Within */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200">
        <div className="intent-container space-y-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4 max-w-2xl">
              <SectionEyebrow>Sub-categories</SectionEyebrow>
              <h2 className="type-h2 text-[#111111] dark:text-white">
                Where we focus within{" "}
                <span className="font-editorial font-normal">
                  {service.shortName.toLowerCase()}.
                </span>
              </h2>
              <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                {config.subcategoriesIntro}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {config.subcategories.map((sub) => {
              const cardBody = (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                        {sub.index}
                      </span>
                      {sub.href && (
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#52504C] dark:text-[#FFD1C2] group-hover:text-[#F24E1E] transition-colors">
                          {sub.ctaLabel ?? "Explore"}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      )}
                    </div>
                    <h3 className="type-h3 text-[#111111] dark:text-white">
                      {sub.title}
                    </h3>
                    <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                      {sub.summary}
                    </p>
                  </div>

                  {/* Micro-deliverables per sub-category */}
                  <div className="flex flex-wrap gap-1.5 border-t border-[#111111]/10 dark:border-white/10 pt-4">
                    {sub.microDeliverables.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full bg-[#F7F4F1] dark:bg-white/[0.08] px-3 py-1.5 text-[12px] font-medium text-[#111111] dark:text-white/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );

              if (sub.href) {
                return (
                  <Link
                    key={sub.title}
                    href={sub.href}
                    className="group block rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#1F1E1C] p-6 sm:p-8 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[#F24E1E]/45"
                  >
                    {cardBody}
                  </Link>
                );
              }

              return (
                <div
                  key={sub.title}
                  className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#1F1E1C] p-6 sm:p-8"
                >
                  {cardBody}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 · Expandable Visual Gallery + Fullscreen Lightbox */}
      <ServiceVisualGallery
        serviceName={service.shortName}
        intro={config.galleryIntro}
        items={config.gallery}
        layout={config.galleryLayout}
      />

      {/* 05 · What We Offer & Micro-Deliverables (merged with Intent Studios edge) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200">
        <div className="intent-container space-y-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4 max-w-2xl">
              <SectionEyebrow>What you get</SectionEyebrow>
              <h2 className="type-h2 text-[#111111] dark:text-white">
                Deliverables built for{" "}
                <span className="font-editorial font-normal">
                  real outcomes.
                </span>
              </h2>
            </div>
            <Button
              href={SITE.primaryCta.href}
              variant="secondary"
              size="md"
              showArrow
            >
              Discuss your scope
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {config.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="flex flex-col justify-between gap-6 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#1F1E1C] p-6 sm:p-8"
              >
                <div className="space-y-3">
                  <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                    {cap.index}
                  </span>
                  <h3 className="type-h3 text-[#111111] dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                    {cap.detail}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Micro-deliverables */}
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {cap.microDeliverables.map((micro) => (
                      <li
                        key={micro}
                        className="flex items-center gap-2 text-[13.5px] font-medium text-[#111111] dark:text-white/90"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#F24E1E]"
                          aria-hidden="true"
                        />
                        <span>{micro}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Merged Intent Studios edge (replaces standalone Old vs New section) */}
                  <div className="border-t border-[#111111]/10 dark:border-white/10 pt-3.5 text-[13px] text-[#52504C] dark:text-[#FFD1C2]">
                    <span className="font-semibold text-[#111111] dark:text-white">
                      The Intent standard:{" "}
                    </span>
                    {cap.studioEdge}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · Service-Specific 4-Step Process Timeline */}
      <ServiceProcessTimeline
        serviceName={service.shortName}
        timeline={service.timeline}
        intro={config.processIntro}
        steps={config.processSteps}
      />

      {/* 07 · Relevant Projects (Scarlet 4:3 Full-Bleed Hover-Zoom Cards) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200">
        <div className="intent-container space-y-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-4 max-w-xl">
              <SectionEyebrow>Relevant work</SectionEyebrow>
              <h2 className="type-h2 text-[#111111] dark:text-white">
                Selected{" "}
                <span className="font-editorial font-normal">
                  {service.shortName.toLowerCase()}
                </span>{" "}
                projects.
              </h2>
            </div>
            <Button
              href={`/work/?service=${service.slug}`}
              variant="secondary"
              size="md"
              showArrow
            >
              See all {service.shortName.toLowerCase()} work
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {matchingProjects.map((project) => {
              const photo = getProjectPhoto(project.slug);
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}/`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#181817] focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                >
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(max-width: 767px) 100vw, 48vw"
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: photo.objectPosition || "50% 50%" }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(0deg, rgba(17,17,17,0.8) 0%, rgba(17,17,17,0.28) 34%, rgba(17,17,17,0) 62%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7">
                    <h3 className="type-h3 text-white">{project.title}</h3>
                    <div className="mt-1 h-[22px] overflow-hidden text-[14px] leading-[22px]">
                      <span className="block text-white/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                        {project.industryLabel} · {project.outcomeTitle}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1.5 font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                      >
                        View case study
                        <ArrowRight className="h-3.5 w-3.5 text-[#F24E1E]" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08 · Engagement Models & Scope Drivers */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 lg:py-24 transition-colors duration-200">
        <div className="intent-container space-y-12">
          <div className="space-y-4 max-w-2xl">
            <SectionEyebrow>Scope &amp; engagement</SectionEyebrow>
            <h2 className="type-h2 text-[#111111] dark:text-white">
              Clear pricing, zero{" "}
              <span className="font-editorial font-normal">surprises.</span>
            </h2>
            <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
              {config.engagementNote}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 sm:p-7">
                <div className="space-y-2.5">
                  <span className="type-p3 text-[#F24E1E]">01 · Fixed sprint</span>
                  <h3 className="type-h3 text-[#111111] dark:text-white">
                    Fixed-Scope Project
                  </h3>
                  <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                    Clear deliverables, milestone checkpoints, and a locked launch
                    window ({service.timeline}) agreed before kickoff.
                  </p>
                </div>
                <Button
                  href={SITE.primaryCta.href}
                  variant="primary"
                  size="md"
                  showArrow
                  className="w-full"
                >
                  Scope a sprint
                </Button>
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 sm:p-7">
                <div className="space-y-2.5">
                  <span className="type-p3 text-[#52504C] dark:text-[#FFD1C2]">
                    02 · Ongoing partner
                  </span>
                  <h3 className="type-h3 text-[#111111] dark:text-white">
                    Monthly Studio Retainer
                  </h3>
                  <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                    Embedded senior design &amp; execution for teams shipping
                    continuously across product, web, and campaigns.
                  </p>
                </div>
                <Button
                  href={SITE.primaryCta.href}
                  variant="secondary"
                  size="md"
                  showArrow
                  className="w-full"
                >
                  Ask about retainers
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 sm:p-7 space-y-4">
              <h3 className="type-h3 text-[#111111] dark:text-white">
                What drives scope
              </h3>
              <ul className="space-y-3">
                {service.priceDrivers.map((driver) => (
                  <li
                    key={driver}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#52504C] dark:text-[#A3A09A]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F24E1E]"
                      aria-hidden="true"
                    />
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 09 · Service FAQ Accordion */}
      <FaqSection
        eyebrow={`${service.shortName} FAQ`}
        heading={`Common questions about\n${service.name}.`}
        items={service.faqs}
      />

      {/* Related Services Strip */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#111111] py-14 transition-colors duration-200">
        <div className="intent-container space-y-6">
          <SectionEyebrow>Often paired with</SectionEyebrow>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group flex items-center justify-between gap-4 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#F24E1E]/45"
              >
                <div className="space-y-1">
                  <div className="type-h3 text-[#111111] dark:text-white group-hover:text-[#F24E1E] transition-colors">
                    {rel.name}
                  </div>
                  <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                    {rel.outcomeLine}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#52504C] dark:text-[#A3A09A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F24E1E]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Band */}
      <ClosingBand
        headline={`Need ${service.name.toLowerCase()} built with`}
        italicAccent="clear intent?"
      />
    </>
  );
}
