import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { ClosingBand } from "@/components/sections/ClosingBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore Intent Studios’ 11 case study slots across websites, digital products, brand identity systems, and AI-led content.",
  alternates: {
    canonical: `${SITE.url}/work/`,
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#f0efed] dark:bg-[#111111] pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="intent-container">
          <div className="mb-10 flex items-center justify-between border-t border-[#111111]/20 dark:border-white/20 pt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#52504C] dark:text-[#A0A0A0]">
            <span>Intent Studios / Selected work</span>
            <span>{String(PROJECTS.length).padStart(2, "0")} case studies</span>
          </div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h1 className="text-[clamp(3.25rem,10vw,8.5rem)] font-semibold uppercase leading-[0.82] tracking-[-0.075em] text-[#111111] dark:text-[#F5F5F5]">
              Selected
              <br />
              Work <span className="align-top text-[0.38em] font-medium tracking-[-0.04em] text-[#a3a09a]">{PROJECTS.length}</span>
            </h1>
            <p className="max-w-[19rem] pb-1 text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0] md:text-[15px]">
              A selection of work across brand identity, digital experiences, and products—made with intent.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#f0efed] dark:bg-[#111111] pb-20 sm:pb-28">
        <div className="intent-container">
          <Suspense fallback={<div className="h-48 rounded-2xl bg-[#FAF9F7] dark:bg-[#181817] border border-[#111111]/10 dark:border-white/10" />}>
            <WorkFilterGrid />
          </Suspense>
        </div>
      </section>

      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#111111] py-14">
        <div className="intent-container">
          <div className="flex flex-col gap-5 rounded-2xl border border-[#111111]/10 dark:border-white/10 bg-[#FAF9F7] dark:bg-[#181817] p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-xl font-semibold text-[#111111] dark:text-[#F5F5F5]">
                Need to see something specific to your category?
              </h2>
              <p className="text-sm text-[#52504C] dark:text-[#A0A0A0]">
                Some client builds live under NDA or in private product decks. Mention your industry on a discovery call and we will walk you through relevant examples live.
              </p>
            </div>
            <Button href={SITE.primaryCta.href} variant="primary" size="md" showArrow className="shrink-0">
              {SITE.primaryCta.label}
            </Button>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
