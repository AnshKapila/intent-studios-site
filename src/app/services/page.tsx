import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { SERVICES, WEBSITE_TYPE_PAGES } from "@/data/services";
import { SERVICE_PAGE_CONFIGS } from "@/data/service-pages";
import { PHOTOS, type LocalPhotoAsset } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceContactForm } from "@/components/services/ServiceContactForm";
import {
  ServicesOverviewShowcase,
  type ServiceOverviewItem,
} from "@/components/services/ServicesOverviewShowcase";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website Design & Build, Product & App Design, Brand Identity, Content & Social, and dedicated E-commerce & Business storefronts — built under one senior roof.",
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
    description: "Marketing sites and storefronts built for conversion.",
  },
  "product-design": {
    timeline: "4–8 weeks",
    tag: "UI/UX & Systems",
    description: "UX and interfaces for digital products.",
  },
  "brand-identity": {
    timeline: "2–4 weeks",
    tag: "Marks & Guidelines",
    description: "Visual identity systems for digital-first brands.",
  },
  "content-social": {
    timeline: "1–3 weeks",
    tag: "AI-Led Production",
    description: "Art-directed product visuals and social content.",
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

const ALL_SERVICES_LIST: ServiceOverviewItem[] = [
  ...SERVICES.map((service) => ({
    index: service.index,
    title: service.name,
    description: SERVICE_META[service.slug]?.description ?? service.outcomeLine,
    href: service.href,
    photo: SERVICE_PAGE_CONFIGS[service.slug].heroPhoto,
    timeline: SERVICE_META[service.slug]?.timeline ?? service.timeline,
    tag: SERVICE_META[service.slug]?.tag ?? service.shortName,
  })),
  {
    index: "05",
    title: WEBSITE_TYPE_PAGES.ecommerce.name,
    description: "D2C storefronts for clear product browsing.",
    href: WEBSITE_TYPE_PAGES.ecommerce.href,
    photo: PHOTOS.cosmeticBottle,
    timeline: WEBSITE_TYPE_PAGES.ecommerce.timeline,
    tag: "D2C Storefronts",
  },
  {
    index: "06",
    title: WEBSITE_TYPE_PAGES.business.name,
    description: "Websites for startups and service firms.",
    href: WEBSITE_TYPE_PAGES.business.href,
    photo: PHOTOS.stackedBooks,
    timeline: WEBSITE_TYPE_PAGES.business.timeline,
    tag: "Conversion Flagships",
  },
];

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-[#F7F4F1] pt-28 pb-10 dark:bg-[#181817] sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14">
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

      <ServicesOverviewShowcase services={ALL_SERVICES_LIST} />

      <FaqSection
        eyebrow="FAQ"
        heading="Project questions."
        intro="Scope, timelines, and how our disciplines work together."
        items={SERVICE_OVERVIEW_FAQS}
      />

      <ServiceContactForm />
    </>
  );
}
