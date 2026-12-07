import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-[#F7F4F1] dark:bg-[#181817] pt-32 pb-20 transition-colors duration-200">
      <div className="intent-container max-w-3xl space-y-6">
        <SectionEyebrow>404 — Page not found</SectionEyebrow>
        <h1 className="type-h1 text-[#111111] dark:text-white">
          That page moved — or{" "}
          <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
            never existed.
          </span>
        </h1>
        <p className="type-p1 max-w-xl text-[#52504C] dark:text-[#A3A09A]">
          Start from our work, explore our four services, or jump straight to
          booking a discovery call.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/work/" variant="secondary" size="md" showArrow>
            Explore Work
          </Button>
          <Button href="/services/" variant="secondary" size="md" showArrow>
            View Services
          </Button>
          <Button href={SITE.primaryCta.href} variant="primary" size="md" showArrow>
            {SITE.primaryCta.label}
          </Button>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#F24E1E] dark:text-[#FFD1C2] transition-colors hover:text-[#111111] dark:hover:text-white"
          >
            Return to Homepage
            <ArrowUpRight className="h-4 w-4 text-[#F24E1E]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
