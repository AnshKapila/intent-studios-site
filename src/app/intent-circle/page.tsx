import type { Metadata } from "next";
import { Check } from "lucide-react";
import { INTENT_CIRCLE } from "@/data/intent-circle";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Intent Circle",
  description: INTENT_CIRCLE.teaserSentence,
  alternates: {
    canonical: `${SITE.url}/intent-circle/`,
  },
};

export default function IntentCirclePage() {
  const heroPhoto = PHOTOS.stackedBooks;

  return (
    <>
      {/* 1. Unified 12-Column Split Hero */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-12 sm:pt-36 sm:pb-16 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                Community / {INTENT_CIRCLE.name}
              </p>
              <h1 className="type-h1 text-[#111111] dark:text-white">
                {INTENT_CIRCLE.heroTitle}
              </h1>
              <p className="type-p1 mt-4 max-w-[540px] text-[#52504C] dark:text-[#A3A09A]">
                {INTENT_CIRCLE.heroSubtitle}
              </p>
              <div className="mt-6">
                <Button href="#join-circle" variant="primary" size="lg" showArrow>
                  Request access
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

      {/* 2. Who it is for */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <SectionEyebrow>Audience</SectionEyebrow>
            <h2 className="type-h2 text-[#111111] dark:text-white">
              Who it is{" "}
              <span className="font-editorial font-normal">for.</span>
            </h2>
            <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
              A focused group built on practical craft rather than noisy networking.
            </p>
          </div>
          <ul className="lg:col-span-8 space-y-3">
            {INTENT_CIRCLE.whoItIsFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3.5 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-5 type-p2 text-[#111111] dark:text-white/90 transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-white dark:hover:bg-[#1F1E1C]"
              >
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#F24E1E]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. What members get — Brand #111111 Charcoal Band (echoing homepage Services band) */}
      <section className="border-t border-white/10 bg-[#111111] text-white py-16 sm:py-24">
        <div className="intent-container space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="type-p3 inline-flex items-center gap-2.5 text-[#FFD1C2]">
              <span className="h-[1px] w-6 bg-[#F24E1E]" aria-hidden="true" />
              Inside the Circle
            </span>
            <h2 className="type-h2 text-white">
              What members{" "}
              <span className="font-editorial font-normal">get.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {INTENT_CIRCLE.whatMembersGet.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="rounded-[16px] border border-white/12 bg-[#181817] p-7 space-y-3 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                  0{idx + 1}
                </span>
                <h3 className="type-h3 text-white">{benefit.title}</h3>
                <p className="type-p2 text-[#A3A09A]">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How to join — Brand #F24E1E Orange Island (echoing homepage Founder Island) */}
      <section
        id="join-circle"
        className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 sm:py-24 transition-colors duration-200"
      >
        <div className="intent-container">
          <div className="rounded-[16px] bg-[#F24E1E] p-7 sm:p-10 lg:p-12 text-white shadow-[0_24px_60px_-20px_rgba(242,78,30,0.3)]">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-3">
                <span className="type-p3 inline-flex items-center gap-2.5 text-white/90">
                  <span className="h-[1px] w-6 bg-white/80" aria-hidden="true" />
                  How to join
                </span>
                <h2 className="type-h2 text-white">
                  Request access to{" "}
                  <span className="font-editorial font-normal">
                    Intent Circle.
                  </span>
                </h2>
                <p className="type-p2 text-white/90">
                  {INTENT_CIRCLE.howToJoinNote}
                </p>
              </div>

              <div className="shrink-0">
                <Button
                  href={SITE.primaryCta.href}
                  variant="light-primary"
                  size="lg"
                  showArrow
                >
                  Get in touch about Intent Circle
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
