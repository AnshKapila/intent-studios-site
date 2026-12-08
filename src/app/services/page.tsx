import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { SERVICE_PAGE_CONFIGS } from "@/data/service-pages";
import { getSubServicesByParent } from "@/data/sub-services";
import { PHOTOS } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceContactForm } from "@/components/services/ServiceContactForm";
import {
  ServicesOverviewShowcase,
  type ServiceOverviewItem,
} from "@/components/services/ServicesOverviewShowcase";

export const metadata: Metadata = {
  title: "Services — Website Design, Product Design, Branding & AI Content",
  description:
    "Explore Intent Studios' four service hubs — Website Design, Product Design, Branding, and AI Content — plus 21 dedicated service pages built for conversion.",
  alternates: {
    canonical: `${SITE.url}/services/`,
  },
};

const SERVICE_META: Record<
  string,
  { timeline: string; tag: string; description: string; ctaLabel: string }
> = {
  "website-design": {
    timeline: "2–6 weeks",
    tag: "Design & Build · No Ads",
    description:
      "E-commerce, business, consultant, NGO, B2B catalog, local business, landing pages, and post-launch maintenance.",
    ctaLabel: "Explore Websites",
  },
  "product-design": {
    timeline: "3–8 weeks",
    tag: "UI/UX Design Only · No Audits",
    description:
      "End-to-end mobile apps, web apps, merchant dashboards, and startup MVPs from user flows to final screens.",
    ctaLabel: "Explore Products",
  },
  branding: {
    timeline: "1–4 weeks",
    tag: "Identity · Packaging · Print · Decks",
    description:
      "Complete brand identity systems, packaging design, brochures & catalogs, and investor pitch decks.",
    ctaLabel: "Explore Branding",
  },
  "ai-content": {
    timeline: "1–3 weeks",
    tag: "Content Production · No Paid Ads",
    description:
      "AI video ads & UGC, short-form drama series, social content, talking-head videos, faceless 2D/3D, and product visuals.",
    ctaLabel: "Explore AI Content",
  },
};

const JOURNEY_STEPS = [
  {
    step: "01",
    label: "Branding",
    href: "/services/branding/",
    summary: "Establish your visual identity, positioning, packaging, and collateral.",
  },
  {
    step: "02",
    label: "Website & Product",
    href: "/services/website-design/",
    summary: "Turn that identity into a high-converting website, store, or digital product.",
  },
  {
    step: "03",
    label: "AI Content",
    href: "/services/ai-content/",
    summary: "Fuel your brand with studio-grade AI video ads, series, and social visuals.",
  },
];

const SERVICE_OVERVIEW_FAQS = [
  {
    question: "Can I combine Branding, Website Design, and AI Content in one project?",
    answer:
      "Yes. Many clients start with Branding or Website Design and continue directly into Product Design or AI Content under one team — keeping every surface visually consistent.",
  },
  {
    question: "Do you run paid ads, performance marketing, or lead generation?",
    answer:
      "No. Intent Studios focuses strictly on design, websites, digital products, branding, and AI content production. We build the assets that make your traffic convert.",
  },
  {
    question: "How is project pricing scoped?",
    answer:
      "Pricing depends on the service hub, page or screen depth, and timeline in your brief. After a 15-minute discovery call, we send a fixed-scope proposal with clear milestones.",
  },
];

// Strictly ONLY the 4 Primary Service Hubs in the main showcase
const PRIMARY_SERVICES_LIST: ServiceOverviewItem[] = SERVICES.map((service) => ({
  index: service.index,
  title: service.name,
  description: SERVICE_META[service.slug]?.description ?? service.outcomeLine,
  href: service.href,
  photo: SERVICE_PAGE_CONFIGS[service.slug].heroPhoto,
  timeline: SERVICE_META[service.slug]?.timeline ?? service.timeline,
  tag: SERVICE_META[service.slug]?.tag ?? service.shortName,
  ctaLabel: SERVICE_META[service.slug]?.ctaLabel ?? `Explore ${service.shortName}`,
}));

// Complete 21 Canonical Sub-Services Directory grouped by the 4 Hubs
const SUB_SERVICE_GROUPS = [
  {
    group: "Website Design",
    hubHref: "/services/website-design/",
    note: "Design & build only — no ads or lead generation.",
    items: getSubServicesByParent("website-design"),
  },
  {
    group: "Product Design",
    hubHref: "/services/product-design/",
    note: "End-to-end UI/UX design — no standalone audits.",
    items: getSubServicesByParent("product-design"),
  },
  {
    group: "Branding",
    hubHref: "/services/branding/",
    note: "Cohesive identity systems — no cheap standalone logos.",
    items: getSubServicesByParent("branding"),
  },
  {
    group: "AI Content",
    hubHref: "/services/ai-content/",
    note: "Creative & video production — no paid advertising.",
    items: getSubServicesByParent("ai-content"),
  },
];

export default function ServicesOverviewPage() {
  return (
    <>
      {/* 1. Unified 12-Column Split Hero */}
      <section className="bg-[#F7F4F1] pt-28 pb-10 dark:bg-[#181817] sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                Services / Intent Studios
              </p>
              <h1 className="type-h1 max-w-[650px] text-[#111111] dark:text-white">
                Design services for{" "}
                <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                  growing teams.
                </span>
              </h1>
              <p className="type-p1 mt-4 max-w-[560px] text-[#52504C] dark:text-[#A3A09A]">
                Pick where you need leverage today — Branding, Website Design,
                Product Design, or AI Content — all under one senior studio.
              </p>
              <div className="mt-5">
                <Button href="#service-contact" variant="primary" size="lg" showArrow>
                  Start a project
                </Button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E4DED8] dark:bg-[#262523] lg:col-span-6">
              <img
                src={PHOTOS.scatteredCard.src}
                srcSet={PHOTOS.scatteredCard.srcSet}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={PHOTOS.scatteredCard.width}
                height={PHOTOS.scatteredCard.height}
                alt={PHOTOS.scatteredCard.alt}
                style={{
                  objectPosition: PHOTOS.scatteredCard.objectPosition ?? "50% 50%",
                }}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>

          {/* Branding -> Website/Product -> AI Content Journey Strip */}
          <div className="mt-10 grid gap-4 border-t border-[#111111]/10 dark:border-white/10 pt-8 md:grid-cols-3">
            {JOURNEY_STEPS.map((item, idx) => (
              <Link
                key={item.step}
                href={item.href}
                className="group flex flex-col justify-between gap-3 rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#1F1E1C] p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#F24E1E]/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="tabular-nums text-[12px] font-semibold text-[#F24E1E]">
                    Step {item.step}
                  </span>
                  {idx < JOURNEY_STEPS.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#7C756D] dark:text-[#A3A09A] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F24E1E]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div>
                  <h2 className="type-h3 text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                    {item.label}
                  </h2>
                  <p className="type-p2 mt-1 text-[14px] leading-[21px] text-[#52504C] dark:text-[#A3A09A]">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Primary Four Service Hubs */}
      <ServicesOverviewShowcase services={PRIMARY_SERVICES_LIST} />

      {/* 3. Complete Specialized & Sub-Services Directory (All 21 Pages) */}
      <section
        aria-labelledby="sub-services-heading"
        className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 sm:py-24 transition-colors duration-200"
      >
        <div className="intent-container space-y-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <SectionEyebrow>All specialized services</SectionEyebrow>
              <h2
                id="sub-services-heading"
                className="type-h2 text-[#111111] dark:text-white"
              >
                Focused engagements,{" "}
                <span className="font-editorial font-normal">
                  built to order.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="type-p2 max-w-xl text-[#52504C] dark:text-[#A3A09A]">
                Jump straight to the exact website type, product surface,
                branding deliverable, or AI content format your team needs.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SUB_SERVICE_GROUPS.map((group) => (
              <div
                key={group.group}
                className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="type-h3 text-[#111111] dark:text-white">
                      {group.group}
                    </h3>
                    <p className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                      {group.note}
                    </p>
                  </div>
                  <Link
                    href={group.hubHref}
                    className="shrink-0 text-[13px] font-medium text-[#F24E1E] underline underline-offset-4 hover:text-[#D94114]"
                  >
                    Hub
                  </Link>
                </div>

                <ul className="divide-y divide-[#111111]/10 dark:divide-white/10 border-t border-[#111111]/10 dark:border-white/10">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-[#F24E1E]"
                      >
                        <div className="min-w-0">
                          <span className="block text-[15px] font-medium text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                            {item.name}
                          </span>
                          <span className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                            {item.timeline}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#7C756D] dark:text-[#A3A09A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F24E1E]"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Homepage-Matched Interactive FAQ */}
      <FaqSection
        eyebrow="FAQ"
        heading="Project questions."
        intro="Scope, timelines, and how our disciplines work together."
        items={SERVICE_OVERVIEW_FAQS}
      />

      {/* 5. Multi-Service Contact Band */}
      <ServiceContactForm />
    </>
  );
}
