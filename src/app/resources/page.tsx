import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { ResourcesDirectory } from "@/components/resources/ResourcesDirectory";
import { ClosingBand } from "@/components/sections/ClosingBand";

export const metadata: Metadata = {
  title: "Resources — Brand, Website & AI Content Playbooks",
  description:
    "Practical playbooks, conversion checklists, UX teardowns, and AI content frameworks curated by Intent Studios for founders and growing brands.",
  alternates: {
    canonical: `${SITE.url}/resources/`,
  },
};

export default function ResourcesPage() {
  return (
    <>
      {/* 1. Editorial Hero */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-12 sm:pt-36 sm:pb-16 transition-colors duration-200">
        <div className="intent-container">
          <ScrollReveal className="max-w-3xl space-y-5">
            <SectionEyebrow>Resources / Content Library</SectionEyebrow>
            <h1 className="type-h1 text-[#111111] dark:text-white">
              Playbooks &amp; guides for{" "}
              <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                sharper brands.
              </span>
            </h1>
            <p className="type-p1 max-w-2xl text-[#52504C] dark:text-[#A3A09A]">
              Practical teardowns, conversion checklists, and content frameworks
              we build from real client work — updated regularly so founders and
              teams can reference what actually works.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href="/contact/" variant="primary" size="lg" showArrow>
                Request a custom audit
              </Button>
              <Button href="/work/" variant="secondary" size="lg" showArrow>
                See our work
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Filterable Resources Directory */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container">
          <ResourcesDirectory />
        </div>
      </section>

      {/* 3. Closing CTA Band */}
      <ClosingBand
        headline="Want us to apply this directly to"
        italicAccent="your brand?"
        subline="Skip the trial and error. Book a 15-minute discovery call and get a clear, fixed-scope roadmap for your website, product, brand, or AI content."
      />
    </>
  );
}
