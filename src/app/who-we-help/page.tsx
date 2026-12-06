import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { ClosingBand } from "@/components/sections/ClosingBand";

export const metadata: Metadata = {
  title: "Who We Help",
  description:
    "Explore how Intent Studios partners with Consultants & Solopreneurs, D2C & Product Brands, Startups & SaaS, and Fitness & Wellness teams.",
  alternates: {
    canonical: `${SITE.url}/who-we-help/`,
  },
};

const INDUSTRY_PHOTOS: Record<string, typeof PHOTOS.fitnessGym> = {
  "fitness-wellness": PHOTOS.fitnessGym,
  "d2c-brands": PHOTOS.cosmeticBottle,
};

export default function WhoWeHelpPage() {
  const heroPhoto = PHOTOS.sunlitLamp;

  return (
    <>
      {/* 1. Unified 12-Column Split Hero */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-12 sm:pt-36 sm:pb-16 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                Who we help / Intent Studios
              </p>
              <h1 className="type-h1 text-[#111111] dark:text-white">
                Built where credibility drives{" "}
                <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                  revenue.
                </span>
              </h1>
              <p className="type-p1 mt-4 max-w-[560px] text-[#52504C] dark:text-[#A3A09A]">
                We publish dedicated industry playbooks where we have deep
                category proof — plus partner with consultants, SaaS startups,
                and growing service teams.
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

      {/* 2. Photographic Industry Playbook Cards (Zero Captions, Pure White Hover Elevation) */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container space-y-10">
          <div className="grid gap-6 md:grid-cols-2">
            {INDUSTRIES.map((industry, idx) => {
              const photo = INDUSTRY_PHOTOS[industry.slug] ?? PHOTOS.studioNotebook;
              return (
                <Link
                  key={industry.slug}
                  href={industry.href}
                  className="group flex flex-col rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-[#F7F4F1] dark:bg-[#181817] p-3 transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#111111]/18 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(17,17,17,0.14)] dark:hover:border-white/20 dark:hover:bg-[#1F1E1C] dark:hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.45)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#181817]">
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 767px) 100vw, 50vw"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: photo.objectPosition ?? "50% 50%" }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-4 pt-5 sm:p-5">
                    <div className="space-y-2.5">
                      <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                        0{idx + 1}
                      </span>
                      <h2 className="type-h3 text-[#111111] dark:text-white transition-colors duration-200 group-hover:text-[#F24E1E]">
                        {industry.name}
                      </h2>
                      <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                        {industry.shortDesc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                      Explore {industry.name}
                      <ArrowUpRight
                        className="h-4 w-4 text-[#F24E1E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="type-p2 max-w-3xl text-[#52504C] dark:text-[#A3A09A]">
            We also partner closely with consultants &amp; solopreneurs,
            early-stage SaaS startups, real estate &amp; architecture studios,
            and service firms.
          </p>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
