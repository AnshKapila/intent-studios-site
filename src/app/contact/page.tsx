import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { SITE } from "@/data/site";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Intent Studios what you are building. Send a project brief or reach out directly; we reply within one business day.",
  alternates: {
    canonical: `${SITE.url}/contact/`,
  },
};

const CONTACT_FAQ = [
  {
    question: "How quickly will I hear back after sending the form?",
    answer:
      "Within one business day. If a conversation would help, we will suggest a time to talk in our reply.",
  },
  {
    question: "Do I need a full RFP or detailed spec before getting in touch?",
    answer:
      "Not at all. A few lines about your business, what feels broken or outdated today, and your rough target timeline are plenty to start a productive conversation.",
  },
  {
    question: "What if we are not sure which service we need first?",
    answer:
      "That is exactly what the first conversation is for. Share what you know so far; we will listen first and help identify the clearest next step.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* 1. Unified Split Contact Hero & Brief Form (Homepage Design System + Full Light/Dark Parity) */}
      <section className="bg-[#F7F4F1] dark:bg-[#181817] pt-28 pb-16 sm:pt-36 sm:pb-24 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column (5 cols): Editorial Intro + Direct Access Channels */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
              <div className="space-y-4">
                <SectionEyebrow>Start a conversation</SectionEyebrow>
                <h1 className="type-h1 text-[#111111] dark:text-white">
                  Let’s make it{" "}
                  <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                    happen.
                  </span>
                </h1>
                <p className="type-p1 max-w-[440px] text-[#52504C] dark:text-[#A3A09A]">
                  Great work starts with a clear conversation. Share what you
                  are building — Ansh reads every brief personally and replies
                  within one business day.
                </p>
              </div>

              {/* Direct Contact Channels */}
              <div className="space-y-3 border-t border-[#111111]/10 dark:border-white/10 pt-6">
                <p className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                  Prefer to reach out directly?
                </p>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="group flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] border border-[#111111]/10 dark:border-white/12 bg-white dark:bg-[#1F1E1C] px-4 py-3 text-[14px] font-medium text-[#111111] dark:text-white transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#111111]/25 dark:hover:border-white/25"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Mail
                        className="h-4 w-4 shrink-0 text-[#F24E1E]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{SITE.contact.email}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#7C756D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F24E1E]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={SITE.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] border border-[#111111]/10 dark:border-white/12 bg-white dark:bg-[#1F1E1C] px-4 py-3 text-[14px] font-medium text-[#111111] dark:text-white transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#111111]/25 dark:hover:border-white/25"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <MessageSquare
                        className="h-4 w-4 shrink-0 text-[#F24E1E]"
                        aria-hidden="true"
                      />
                      <span>{SITE.contact.whatsappLabel}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#7C756D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F24E1E]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Compact Founder Direct Note */}
              <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#1F1E1C] p-6 space-y-3">
                <p className="type-p2 text-[#111111] dark:text-white/90">
                  “We listen first, then lead. If a direction works against your
                  own goals, we say it clearly and show you the stronger path.”
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <img
                    src="/images/founder-ansh.jpg"
                    width={36}
                    height={36}
                    alt={SITE.founder.name}
                    className="h-9 w-9 rounded-full object-cover object-top border border-[#111111]/10 dark:border-white/15"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-[#111111] dark:text-white">
                      {SITE.founder.name}
                    </p>
                    <p className="text-[12px] text-[#7C756D] dark:text-[#A3A09A]">
                      {SITE.founder.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Clean Elevated Form Container */}
            <div className="lg:col-span-7 rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] p-6 sm:p-8 lg:p-10 shadow-[0_16px_44px_-20px_rgba(17,17,17,0.12)] dark:shadow-none">
              <div className="mb-6 space-y-1.5 border-b border-[#111111]/10 dark:border-white/10 pb-5">
                <h2 className="type-h3 text-[#111111] dark:text-white">
                  Tell us about your project
                </h2>
                <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                  Start with your name, email, and idea. Scope and timing can be
                  worked out together.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Homepage-Matched Interactive FAQ */}
      <FaqSection
        eyebrow="Before We Speak"
        heading="Three quick answers."
        intro="What happens after you send a brief."
        items={CONTACT_FAQ}
      />
    </>
  );
}
