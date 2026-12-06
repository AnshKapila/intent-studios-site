import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SchedulerEmbed } from "@/components/contact/SchedulerEmbed";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { IntentCircleTeaser } from "@/components/sections/IntentCircleTeaser";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your enquiry has been received by Intent Studios.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: `${SITE.url}/thank-you/`,
  },
};

export default function ThankYouPage() {
  const related = getFeaturedProjects().slice(0, 2);

  return (
    <>
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-32 pb-16 sm:pt-40 sm:pb-24 transition-colors duration-200">
        <div className="intent-container max-w-3xl space-y-6">
          <SectionEyebrow>Brief Received</SectionEyebrow>
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              className="mt-1.5 h-8 w-8 shrink-0 text-[#F24E1E]"
              aria-hidden="true"
            />
            <h1 className="type-h1 text-[#111111] dark:text-white">
              Thank you — we are{" "}
              <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                on it.
              </span>
            </h1>
          </div>
          <p className="type-p1 text-[#52504C] dark:text-[#A3A09A]">
            We review every enquiry personally and respond within one business
            day. If you have not booked your 15-minute discovery call yet, you
            can grab a time directly below.
          </p>

          <div className="pt-4">
            <SchedulerEmbed id="thank-you-scheduler" />
          </div>
        </div>
      </section>

      <RelatedWorkSection
        projects={related}
        eyebrow="While You Wait"
        heading="Explore two recent builds."
      />

      <IntentCircleTeaser />
    </>
  );
}
