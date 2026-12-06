import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Intent Studios.",
  alternates: {
    canonical: `${SITE.url}/terms/`,
  },
};

export default function TermsPage() {
  return (
    <section className="bg-white dark:bg-[#111111] pt-32 pb-24 sm:pt-40 transition-colors duration-200">
      <div className="intent-container max-w-3xl space-y-8">
        <div className="space-y-4">
          <SectionEyebrow>Legal</SectionEyebrow>
          <h1 className="type-h1 text-[#111111] dark:text-white">
            Terms of{" "}
            <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
              Service.
            </span>
          </h1>
          <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
            General terms governing use of the Intent Studios website and project engagements.
          </p>
        </div>

        <div className="space-y-8 border-t border-[#111111]/10 dark:border-white/10 pt-8 type-p2 text-[#52504C] dark:text-[#A3A09A]">
          <section className="space-y-2">
            <h2 className="type-h3 text-[#111111] dark:text-white">
              1. Scope of website content
            </h2>
            <p>
              Content on this website provides general information about Intent Studios’ services and approach. Specific project scope, timelines, deliverables, and fees are governed solely by signed client proposals and statements of work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="type-h3 text-[#111111] dark:text-white">
              2. Intellectual property
            </h2>
            <p>
              All brand marks, design systems, copy, and code published on this site belong to Intent Studios unless otherwise attributed. Client project intellectual property transfers per the terms of each signed agreement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="type-h3 text-[#111111] dark:text-white">
              3. Contact
            </h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a
                href={`mailto:${SITE.contact.email}`}
                className="font-medium text-[#F24E1E] dark:text-[#FFD1C2] underline underline-offset-4"
              >
                {SITE.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
