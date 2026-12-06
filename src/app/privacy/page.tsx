import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Intent Studios.",
  alternates: {
    canonical: `${SITE.url}/privacy/`,
  },
};

export default function PrivacyPage() {
  return (
    <section className="bg-white dark:bg-[#111111] pt-32 pb-24 sm:pt-40 transition-colors duration-200">
      <div className="intent-container max-w-3xl space-y-8">
        <div className="space-y-4">
          <SectionEyebrow>Legal</SectionEyebrow>
          <h1 className="type-h1 text-[#111111] dark:text-white">
            Privacy{" "}
            <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
              Policy.
            </span>
          </h1>
          <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
            How Intent Studios collects, uses, and protects your enquiry details.
          </p>
        </div>

        <div className="space-y-8 border-t border-[#111111]/10 dark:border-white/10 pt-8 type-p2 text-[#52504C] dark:text-[#A3A09A]">
          <section className="space-y-2">
            <h2 className="type-h3 text-[#111111] dark:text-white">
              1. Information we collect
            </h2>
            <p>
              When you submit an enquiry or book a discovery call with Intent Studios, we collect only the details you voluntarily provide — such as your name, work email address, company URL, and project brief.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="type-h3 text-[#111111] dark:text-white">
              2. How we use your information
            </h2>
            <p>
              We use your contact information strictly to respond to your enquiry, prepare for your discovery call, and communicate regarding active engagements. We never sell or rent your data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="type-h3 text-[#111111] dark:text-white">
              3. Data retention &amp; deletion
            </h2>
            <p>
              You may request access to, correction of, or deletion of your personal contact details at any time by emailing{" "}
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
