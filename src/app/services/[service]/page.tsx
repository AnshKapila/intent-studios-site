import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SERVICE_PAGE_CONFIGS } from "@/data/service-pages";
import { getSubServicesByParent } from "@/data/sub-services";
import { SERVICE_TOOL_LOGOS } from "@/data/service-tools";
import { getProjectsByService } from "@/data/projects";
import { getProjectPhoto } from "@/data/media";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { ServiceDeliverableCards } from "@/components/services/ServiceDeliverableCards";
import { ServiceLogoMarquee } from "@/components/services/ServiceLogoMarquee";
import { ServiceProcessTimeline } from "@/components/services/ServiceProcessTimeline";
import { ServiceVisualGallery } from "@/components/services/ServiceVisualGallery";
import { ServiceSubcategoriesAccordion } from "@/components/services/ServiceSubcategoriesAccordion";
import { ServiceContactForm } from "@/components/services/ServiceContactForm";
import { FaqSection } from "@/components/sections/FaqSection";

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
  if (slug === "brand-identity") redirect("/services/branding/");
  if (slug === "content-social") redirect("/services/ai-content/");

  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const currentIndex = SERVICES.findIndex((s) => s.slug === service.slug);
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];

  const config = SERVICE_PAGE_CONFIGS[service.slug];
  const hubSubServices = getSubServicesByParent(service.slug);
  const matchingProjects = getProjectsByService(service.slug).slice(0, 4);

  return (
    <>
      {/* 01 · Cobalt-Structured Hero + Full-Width Cover Image */}
      <section className="relative overflow-hidden bg-white dark:bg-[#111111] pt-28 pb-8 lg:pt-36 lg:pb-10 transition-colors duration-200">
        <div className="intent-container space-y-12">
          {/* Left-Aligned Cobalt Hero Header */}
          <div className="flex flex-col items-start gap-5 max-w-4xl">
            <Link
              href="/services/"
              className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#52504C] dark:text-[#A3A09A] hover:text-[#111111] dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All services
            </Link>

            <span className="tabular-nums text-[15px] font-semibold text-[#F24E1E]">
              {service.index}
            </span>

            <h1 className="type-h1 text-[#111111] dark:text-white">
              {service.name}
            </h1>

            <p className="type-p1 max-w-2xl text-[#52504C] dark:text-[#A3A09A]">
              {service.heroTitle}
            </p>
          </div>

          {/* Large Full-Width Editorial Cover Image (Cobalt Cover Structure) */}
          <div className="relative h-[320px] sm:h-[440px] lg:h-[540px] w-full overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#181817]">
            <img
              src={config.heroPhoto.src}
              srcSet={config.heroPhoto.srcSet}
              sizes="(max-width: 767px) 100vw, 1280px"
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
          </div>
        </div>
      </section>

      {/* 01b · Single-Line Tool & Platform Logo Marquee (Homepage Taffy Motion & Hover) */}
      <ServiceLogoMarquee
        items={SERVICE_TOOL_LOGOS[service.slug]}
        ariaLabel={`${service.name} tools and platforms`}
      />

      {/* 02 · Cobalt 2-Column Body + Sticky 3-Feature Details Card (Timeline · Stack · What's Included) */}
      <section className="bg-white dark:bg-[#111111] pb-16 lg:pb-24 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (7 cols): What you get + How it runs + Core Deliverables */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <h2 className="type-h2 text-[#111111] dark:text-white">
                  What you get
                </h2>
                <p className="type-p1 text-[#52504C] dark:text-[#A3A09A]">
                  {service.heroIntro}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="type-h2 text-[#111111] dark:text-white">
                  How it runs
                </h2>
                <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                  {config.processIntro} {config.engagementNote}
                </p>
              </div>

              {/* 4 Interactive Deliverable Pillars with Micro-Deliverables & Intent Standard */}
              <ServiceDeliverableCards capabilities={config.capabilities} />
            </div>

            {/* Right Column (5 cols): Cobalt Sticky 3-Feature Details Sidebar */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#1F1E1C] p-7 sm:p-8 space-y-6">
                {/* Feature 1: Typical Timeline */}
                <div className="space-y-1">
                  <span className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
                    Typical timeline
                  </span>
                  <p className="type-h3 tabular-nums text-[#111111] dark:text-white">
                    {service.timeline}
                  </p>
                </div>

                {/* Feature 2: Core Stack & Format */}
                <div className="border-t border-[#111111]/12 dark:border-white/12 pt-5 space-y-2">
                  <span className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
                    Core stack &amp; craft
                  </span>
                  <p className="text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[#111111] dark:text-white">
                    {config.heroBadge}
                  </p>
                </div>

                {/* Feature 3: What's Included */}
                <div className="border-t border-[#111111]/12 dark:border-white/12 pt-5 space-y-3">
                  <span className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
                    What’s included
                  </span>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2.5 text-[15px] font-medium leading-[1.4] text-[#111111] dark:text-white"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F24E1E]"
                        />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Forma Kinetic Pill CTA */}
                <div className="pt-2">
                  <Button
                    href="#service-contact"
                    variant="primary"
                    size="lg"
                    showArrow
                    className="w-full"
                  >
                    Start a project
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 03 · Sub-Categories We Work Within (4-panel horizontal hover accordion) */}
      <ServiceSubcategoriesAccordion
        serviceShortName={service.shortName}
        intro={config.subcategoriesIntro}
        subcategories={config.subcategories}
      />

      {/* 03b · Complete Hub Sub-Services Directory (every specialized page under this hub) */}
      {hubSubServices.length > 0 && (
        <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-14 sm:py-16 transition-colors duration-200">
          <div className="intent-container space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <SectionEyebrow>{`All ${service.shortName.toLowerCase()} pages`}</SectionEyebrow>
                <h2 className="type-h2 text-[#111111] dark:text-white">
                  Explore every{" "}
                  <span className="font-editorial font-normal">
                    {service.shortName.toLowerCase()}
                  </span>{" "}
                  option.
                </h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hubSubServices.map((sub, idx) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className="group flex flex-col justify-between gap-4 rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-[#F7F4F1] dark:bg-[#181817] p-5 transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#111111]/18 hover:bg-white dark:hover:border-white/20 dark:hover:bg-[#1F1E1C]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums text-[12px] font-semibold text-[#F24E1E]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                        {sub.timeline}
                      </span>
                    </div>
                    <h3 className="type-h3 text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                      {sub.name}
                    </h3>
                    <p className="type-p2 text-[14px] leading-[21px] text-[#52504C] dark:text-[#A3A09A] line-clamp-2">
                      {sub.intro}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111111] dark:text-white group-hover:text-[#F24E1E]">
                    View page
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F24E1E]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 04 · Process & Sign-Offs Timeline (Cobalt "Eight weeks, six sign-offs" Track) */}
      <ServiceProcessTimeline
        serviceName={service.shortName}
        timeline={service.timeline}
        intro={config.processIntro}
        steps={config.processSteps}
      />

      {/* 05 · Compact 2-Row Visual Gallery + Fullscreen Lightbox */}
      <ServiceVisualGallery
        serviceName={service.shortName}
        intro={config.galleryIntro}
        items={config.gallery}
        layout={config.galleryLayout}
      />

      {/* 05 · Relevant Projects (Scarlet 4:3 Full-Bleed Hover-Zoom Cards) */}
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

      {/* 06 · Service FAQ Accordion */}
      <FaqSection
        eyebrow={`${service.shortName} FAQ`}
        heading={`Common questions about\n${service.name}.`}
        items={service.faqs}
      />

      {/* 07 · Cobalt-Style "Next service" Full-Width Hairline Row */}
      <section className="bg-white dark:bg-[#111111] pb-16 lg:pb-24 transition-colors duration-200">
        <div className="intent-container">
          <Link
            href={nextService.href}
            className="group flex items-center justify-between gap-6 border-y border-[#111111]/12 dark:border-white/12 py-8 sm:py-10 transition-colors hover:border-[#111111]/30 dark:hover:border-white/30"
          >
            <div className="space-y-1.5">
              <span className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
                Next service · {nextService.index}
              </span>
              <h2 className="type-h1 text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                {nextService.name}
              </h2>
            </div>

            <span
              aria-hidden="true"
              className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full bg-[#F24E1E] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2"
            >
              <ArrowRight className="h-6 w-6" />
            </span>
          </Link>
        </div>
      </section>

      {/* 08 · End-of-Page Inline Contact Form (No Budget · Multi-Service Dropdown) */}
      <ServiceContactForm defaultServiceSlug={service.slug} />
    </>
  );
}
