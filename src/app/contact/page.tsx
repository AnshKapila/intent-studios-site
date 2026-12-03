import type { Metadata } from "next";
import { Mail, MessageSquare, ArrowDown } from "lucide-react";
import { SITE } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { ClientQuoteCard } from "@/components/sections/ClientQuoteCard";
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
      <section className="bg-[#F7F4F1] py-8 sm:py-10">
        <div className="intent-container grid items-stretch gap-0 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="flex flex-col justify-center space-y-8 bg-white px-6 py-10 sm:px-10 lg:sticky lg:top-28 lg:min-h-[calc(100svh-8rem)] lg:justify-start lg:px-12">
            <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#52504C]">
              01 / Start a conversation
              <span className="h-1 w-1 rounded-full bg-[#F24E1E]" aria-hidden="true" />
            </p>
            <h1 className="text-[clamp(3rem,5vw,5rem)] font-medium leading-[0.86] tracking-[-0.075em] text-[#111111]">
              <span className="whitespace-nowrap">Let’s make</span>
              <br />
              <span className="whitespace-nowrap">it happen</span>
              <span className="text-[#F24E1E]">.</span>
            </h1>
            <p className="max-w-[24rem] text-sm leading-relaxed text-[#52504C]">
              Great work starts with a conversation. Share your plans — we’ll help
              shape what comes next.
            </p>
            <a
              href="#other-ways"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[#52504C] transition-colors hover:text-[#111111]"
            >
              Prefer to reach us directly?
              <ArrowDown className="h-4 w-4 text-[#F24E1E]" aria-hidden="true" />
            </a>
          </div>

          <div className="relative isolate overflow-hidden bg-[#080808] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div
                className="absolute right-[-12%] top-[18%] hidden h-[34rem] w-[38rem] rotate-[-18deg] rounded-[42%] border border-white/[0.08] opacity-35 lg:block"
                style={{
                  background:
                    "radial-gradient(ellipse at 32% 28%, rgba(255,255,255,.12), transparent 30%), radial-gradient(ellipse at 75% 73%, rgba(242,78,30,.25), transparent 35%), linear-gradient(140deg, #171717 5%, #090909 58%, #1b0c08 100%)",
                  boxShadow:
                    "inset 18px 18px 36px rgba(255,255,255,.05), inset -24px -28px 48px rgba(0,0,0,.9), 0 32px 90px rgba(0,0,0,.7)",
                }}
              >
                <div className="absolute inset-[15%] rotate-[18deg] rounded-[40%] border border-white/[0.07] bg-black/30 shadow-[inset_12px_12px_28px_rgba(255,255,255,0.035)]" />
                <div className="absolute -bottom-[14%] left-[12%] h-[54%] w-[72%] rotate-[11deg] rounded-[48%] border border-white/[0.06] bg-gradient-to-br from-[#171717] via-[#0a0a0a] to-[#23110c]" />
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_58%,rgba(242,78,30,0.08),transparent_35%)]" />
            </div>

            <div className="relative z-10 space-y-6">
              <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Start with your name, email and idea. Budget and timing can be worked
                out together.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section
        id="other-ways"
        className="border-t border-[#111111]/10 bg-[#F7F4F1] py-14 dark:border-white/10 dark:bg-[#111111] sm:py-20"
      >
        <div className="intent-container grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F24E1E]">
              02 / Other ways to connect
            </p>
            <h2 className="max-w-lg text-3xl font-medium tracking-[-0.04em] text-[#111111] dark:text-[#F5F5F5] sm:text-4xl">
              Prefer a direct conversation?
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#52504C] dark:text-[#A0A0A0]">
              Reach out by email or WhatsApp and tell us a little about what you need.
              We’ll get back to you within one business day.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`mailto:${SITE.contact.email}`}
                className="flex min-h-[52px] items-center gap-3 border border-[#111111]/10 bg-white px-4 py-3 text-sm text-[#111111] transition-colors hover:border-[#F24E1E] dark:border-white/10 dark:bg-[#181817] dark:text-[#F5F5F5]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F24E1E]" aria-hidden="true" />
                <span className="truncate">{SITE.contact.email}</span>
              </a>
              <a
                href={SITE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center gap-3 border border-[#111111]/10 bg-white px-4 py-3 text-sm text-[#111111] transition-colors hover:border-[#F24E1E] dark:border-white/10 dark:bg-[#181817] dark:text-[#F5F5F5]"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#F24E1E]" aria-hidden="true" />
                <span>{SITE.contact.whatsappLabel}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <ClientQuoteCard
              quote="We listen first, then lead. If a requested direction works against your own goals, we say it once clearly and show you the stronger path."
              name={SITE.founder.name}
              role="Founder & Creative Director"
              company="Intent Studios"
              credibilityLine="Direct senior communication"
            />
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow="Before We Speak"
        heading="Three quick answers."
        items={CONTACT_FAQ}
        surface="deep"
      />
    </>
  );
}
