import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/site";
import { SERVICES, WEBSITE_TYPE_PAGES } from "@/data/services";
import { SERVICE_PAGE_CONFIGS } from "@/data/service-pages";
import { PHOTOS, type LocalPhotoAsset } from "@/data/media";
import { LOGO_ROW_ONE, type ClientLogoItem } from "@/data/logos";
import { Button } from "@/components/ui/Button";
import { ServiceContactForm } from "@/components/services/ServiceContactForm";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website Design & Build, Product & App Design, Brand Identity, Content & Social, and dedicated E-commerce & Business storefronts — built under one senior roof.",
  alternates: {
    canonical: `${SITE.url}/services/`,
  },
};

interface OverviewServiceCard {
  index: string;
  title: string;
  description: string;
  href: string;
  photo: LocalPhotoAsset;
  timeline: string;
  tag: string;
}

const SERVICE_META: Record<string, { timeline: string; tag: string }> = {
  "website-design": { timeline: "3–6 weeks", tag: "Next.js & Shopify" },
  "product-design": { timeline: "4–8 weeks", tag: "UI/UX & Systems" },
  "brand-identity": { timeline: "2–4 weeks", tag: "Marks & Guidelines" },
  "content-social": { timeline: "1–3 weeks", tag: "AI-Led Production" },
};

const ALL_SERVICES_LIST: OverviewServiceCard[] = [
  ...SERVICES.map((service) => ({
    index: service.index,
    title: service.name,
    description: service.outcomeLine,
    href: service.href,
    photo: SERVICE_PAGE_CONFIGS[service.slug].heroPhoto,
    timeline: SERVICE_META[service.slug]?.timeline ?? service.timeline,
    tag: SERVICE_META[service.slug]?.tag ?? service.shortName,
  })),
  {
    index: "05",
    title: WEBSITE_TYPE_PAGES.ecommerce.name,
    description:
      "Fast, editorial D2C storefronts built around product clarity, mobile speed, and checkout conversion.",
    href: WEBSITE_TYPE_PAGES.ecommerce.href,
    photo: PHOTOS.cosmeticBottle,
    timeline: WEBSITE_TYPE_PAGES.ecommerce.timeline,
    tag: "D2C Storefronts",
  },
  {
    index: "06",
    title: WEBSITE_TYPE_PAGES.business.name,
    description:
      "High-trust digital flagships for startups, studios, and service firms that turn traffic into booked calls.",
    href: WEBSITE_TYPE_PAGES.business.href,
    photo: PHOTOS.stackedBooks,
    timeline: WEBSITE_TYPE_PAGES.business.timeline,
    tag: "Conversion Flagships",
  },
];

function TrustLogoMark({ mark }: { mark: ClientLogoItem["mark"] }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {mark === "bar" && (
        <>
          <rect x="3" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
          <rect
            x="11"
            y="9"
            width="10"
            height="11"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.45"
          />
        </>
      )}
      {mark === "leaf" && (
        <path
          d="M5 19C5 10.5 10.5 5 19 5C19 13.5 13.5 19 5 19Z"
          fill="currentColor"
        />
      )}
      {mark === "pulse" && (
        <path
          d="M3 12H7L10 5L14 19L17 12H21"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {mark === "ring" && (
        <>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </>
      )}
      {mark === "peak" && (
        <path d="M3 19L12 5L21 19H3Z" fill="currentColor" />
      )}
      {mark === "arch" && (
        <path
          d="M5 19V11C5 7.13 8.13 4 12 4C15.87 4 19 7.13 19 11V19H15V11C15 9.34 13.66 8 12 8C10.34 8 9 9.34 9 11V19H5Z"
          fill="currentColor"
        />
      )}
    </svg>
  );
}

export default function ServicesOverviewPage() {
  return (
    <>
      {/* 1. Cobalt-Structured Hero: Oversized Left H1 + Split Subhead/CTA + Trust Logo Strip */}
      <section className="bg-white dark:bg-[#111111] pt-36 pb-12 sm:pt-44 sm:pb-16">
        <div className="intent-container">
          <h1 className="type-h1 max-w-[960px] text-[#111111] dark:text-white">
            Design, engineering &amp; AI production, under one{" "}
            <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
              roof.
            </span>
          </h1>

          {/* Split subhead (left) + Primary Forma Kinetic Pill CTA (right) */}
          <div className="mt-6 sm:mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="type-p1 max-w-[540px] text-[#52504C] dark:text-[#A3A09A]">
              One senior team across brand, web, product, and content. Most
              clients start with a website or identity and stay for the rest.
            </p>
            <div className="shrink-0">
              <Button href="#service-contact" variant="primary" size="lg">
                Start a project
              </Button>
            </div>
          </div>

          {/* Client Logo / Trust Strip */}
          <div className="mt-14 sm:mt-16 pt-8 border-t border-[#111111]/[0.08] dark:border-white/[0.08] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <span className="type-p3 shrink-0 text-[#52504C] dark:text-[#A3A09A]">
              Trusted by teams at
            </span>

            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:flex lg:flex-1 lg:items-center lg:justify-between lg:pl-12">
              {LOGO_ROW_ONE.map((logo) => (
                <li
                  key={logo.id}
                  className="inline-flex items-center gap-2 text-[#111111]/55 dark:text-white/55 transition-colors duration-200 hover:text-[#111111] dark:hover:text-white"
                >
                  <TrustLogoMark mark={logo.mark} />
                  <span className="text-[14px] font-semibold tracking-[-0.02em] whitespace-nowrap">
                    {logo.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Cobalt-Structured Services Grid ("Pick where to start") */}
      <section
        aria-labelledby="services-grid-heading"
        className="bg-white dark:bg-[#111111] pt-8 pb-20 sm:pt-12 sm:pb-28"
      >
        <div className="intent-container">
          <h2
            id="services-grid-heading"
            className="type-h2 text-[#111111] dark:text-white"
          >
            Pick where to{" "}
            <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
              start.
            </span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES_LIST.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group flex flex-col rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-[#F7F4F1] dark:bg-[#181817] p-3 transition-[border-color,background-color] duration-200 hover:border-[#F24E1E]/40"
              >
                {/* Top Landscape Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#111111]">
                  <img
                    src={service.photo.src}
                    srcSet={service.photo.srcSet}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={service.photo.alt}
                    style={{
                      objectPosition: service.photo.objectPosition ?? "50% 50%",
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4 pt-5 sm:p-5 sm:pt-6">
                  <div>
                    <span className="type-p3 font-mono font-semibold text-[#F24E1E]">
                      {service.index}
                    </span>
                    <h3 className="type-h3 mt-2 text-[#111111] dark:text-white transition-colors duration-200 group-hover:text-[#F24E1E]">
                      {service.title}
                    </h3>
                    <p className="type-p2 mt-2 text-[#52504C] dark:text-[#A3A09A] line-clamp-2">
                      {service.description}
                    </p>
                  </div>

                  {/* Compact Metadata Pills (Timeline + Scope Focus) */}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-[8px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#1F1E1C] px-3 py-1.5 text-[12px] font-medium leading-none text-[#111111] dark:text-[#F5F5F5]">
                      {service.timeline}
                    </span>
                    <span className="inline-flex items-center rounded-[8px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#1F1E1C] px-3 py-1.5 text-[12px] font-medium leading-none text-[#52504C] dark:text-[#A3A09A]">
                      {service.tag}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. End-of-Page Intent Orange Contact & Multi-Service Inquiry Band */}
      <ServiceContactForm />
    </>
  );
}
