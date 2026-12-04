import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICES, WEBSITE_TYPE_PAGES } from "@/data/services";
import { SERVICE_PAGE_CONFIGS } from "@/data/service-pages";
import { SUB_SERVICES } from "@/data/sub-services";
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
  title: "Services",
  description:
    "Website Design & Build, Product & App Design, Brand Identity, and Content & Social — plus dedicated sub-services for E-commerce, SEO, Graphic Design, LinkedIn Copywriting, UGC Ads, and Motion.",
  alternates: {
    canonical: `${SITE.url}/services/`,
  },
};

const SERVICE_META: Record<
  string,
  { timeline: string; tag: string; description: string }
> = {
  "website-design": {
    timeline: "3–6 weeks",
    tag: "Next.js & Shopify",
    description: "Marketing sites, e-commerce storefronts, and technical SEO built for conversion.",
  },
  "product-design": {
    timeline: "4–8 weeks",
    tag: "UI/UX & Systems",
    description: "SaaS interfaces, mobile apps, and tokenized design systems for digital products.",
  },
  "brand-identity": {
    timeline: "2–4 weeks",
    tag: "Identity · Graphic · Copy",
    description: "Visual identities, posters & banners, packaging, and LinkedIn/social copywriting.",
  },
  "content-social": {
    timeline: "1–3 weeks",
    tag: "AI · UGC · Motion",
    description: "Social media management, faceless channels, UGC ads, and motion-graphic talking head videos.",
  },
};

const SERVICE_OVERVIEW_FAQS = [
  {
    question: "Can I combine services?",
    answer:
      "Yes. Select multiple services in the enquiry form, or share the full brief and we can discuss the right scope.",
  },
  {
    question: "How is project pricing scoped?",
    answer:
      "Pricing depends on the services, deliverables, integrations, and timeline in your brief. Share what you need for a project estimate.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Typical timelines are listed beside each service. The final schedule depends on the agreed scope and deliverables.",
  },
];

// Strictly ONLY the 4 Primary Services in the main showcase (no duplicates)
const PRIMARY_SERVICES_LIST: ServiceOverviewItem[] = SERVICES.map((service) => ({
  index: service.index,
  title: service.name,
  description: SERVICE_META[service.slug]?.description ?? service.outcomeLine,
  href: service.href,
  photo: SERVICE_PAGE_CONFIGS[service.slug].heroPhoto,
  timeline: SERVICE_META[service.slug]?.timeline ?? service.timeline,
  tag: SERVICE_META[service.slug]?.tag ?? service.shortName,
}));

// Dedicated Specialized & Sub-Services Directory (grouped by parent discipline, zero duplication)
const SUB_SERVICE_GROUPS = [
  {
    group: "Websites & Search",
    items: [
      {
        name: WEBSITE_TYPE_PAGES.ecommerce.name,
        timeline: WEBSITE_TYPE_PAGES.ecommerce.timeline,
        href: WEBSITE_TYPE_PAGES.ecommerce.href,
      },
      {
        name: WEBSITE_TYPE_PAGES.business.name,
        timeline: WEBSITE_TYPE_PAGES.business.timeline,
        href: WEBSITE_TYPE_PAGES.business.href,
      },
      ...SUB_SERVICES.filter((s) => s.parentSlug === "website-design").map((s) => ({
        name: s.name,
        timeline: s.timeline,
        href: s.href,
      })),
    ],
  },
  {
    group: "Product & UI/UX",
    items: SUB_SERVICES.filter((s) => s.parentSlug === "product-design").map((s) => ({
      name: s.name,
      timeline: s.timeline,
      href: s.href,
    })),
  },
  {
    group: "Branding, Graphic Design & Copy",
    items: SUB_SERVICES.filter((s) => s.parentSlug === "brand-identity").map((s) => ({
      name: s.name,
      timeline: s.timeline,
      href: s.href,
    })),
  },
  {
    group: "AI Content, UGC & Motion",
    items: SUB_SERVICES.filter((s) => s.parentSlug === "content-social").map((s) => ({
      name: s.name,
      timeline: s.timeline,
      href: s.href,
    })),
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
                One senior team handles brand, web, product, and content from
                strategy through launch.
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
        </div>
      </section>

      {/* 2. Primary Four Services Showcase */}
      <ServicesOverviewShowcase services={PRIMARY_SERVICES_LIST} />

      {/* 3. Dedicated Specialized & Sub-Services Directory */}
      <section
        aria-labelledby="sub-services-heading"
        className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 sm:py-24 transition-colors duration-200"
      >
        <div className="intent-container space-y-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <SectionEyebrow>Specialized &amp; sub-services</SectionEyebrow>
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
                Need something specific instead of a full multi-discipline
                overhaul? Explore our standalone sub-services below.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SUB_SERVICE_GROUPS.map((group) => (
              <div
                key={group.group}
                className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 sm:p-7 space-y-5"
              >
                <h3 className="type-h3 text-[#111111] dark:text-white">
                  {group.group}
                </h3>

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
