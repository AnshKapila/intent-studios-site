"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { PROJECT_PHOTOS, type LocalPhotoAsset } from "@/data/media";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

function InstagramOfficialLogo({ idSuffix }: { idSuffix: string }) {
  const gradId = `ig-official-grad-${idSuffix}`;
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6 shrink-0"
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill={`url(#${gradId})`} />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4.2"
        stroke="white"
        strokeWidth="1.65"
      />
      <circle cx="12" cy="12" r="3.6" stroke="white" strokeWidth="1.65" />
      <circle cx="16.4" cy="7.6" r="1" fill="white" />
    </svg>
  );
}

function LinkedInOfficialLogo() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6 shrink-0"
    >
      <rect width="24" height="24" rx="5.5" fill="#0A66C2" />
      <path
        d="M7.5 10.2V17.5M7.5 6.8V7.1M11.2 17.5V10.2M11.2 12.6C11.2 11.1 12.4 10 13.9 10C15.5 10 16.5 11.1 16.5 12.9V17.5"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface SocialChannel {
  id: string;
  platform: "instagram-studio" | "linkedin" | "instagram-personal";
  platformLabel: string;
  handle: string;
  role: string;
  headline: string;
  summary: string;
  contentPreviewTag: string;
  href: string;
  cta: string;
  previewPhoto: LocalPhotoAsset;
}

const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "studio-instagram",
    platform: "instagram-studio",
    platformLabel: "Instagram · Studio",
    handle: "@intentstudios.in",
    role: "Visual Content Engine",
    headline: "Before/after teardowns & AI launch reels.",
    summary:
      "Short-form visual breakdowns of website redesigns, brand systems, and AI-directed campaign reels.",
    contentPreviewTag: "Reels · Visual Teardowns",
    href: "https://www.instagram.com/intentstudios.in/",
    cta: "Follow @intentstudios.in",
    previewPhoto: PROJECT_PHOTOS["velour-roast"],
  },
  {
    id: "founder-linkedin",
    platform: "linkedin",
    platformLabel: "LinkedIn",
    handle: SITE.founder.linkedinHandle,
    role: "Founder Playbooks",
    headline: "Conversion strategy & product UX notes.",
    summary:
      "Deep-dive case study breakdowns, buyer psychology lessons, and real client shipped outcomes written for founders.",
    contentPreviewTag: "Playbooks · Case Studies",
    href: SITE.founder.linkedin,
    cta: "Connect on LinkedIn",
    previewPhoto: PROJECT_PHOTOS["northline-advisory"],
  },
  {
    id: "personal-instagram",
    platform: "instagram-personal",
    platformLabel: "Instagram · Personal",
    handle: SITE.founder.instagramHandle,
    role: "Craft & Behind the Scenes",
    headline: "Design process, UI craft & founder life.",
    summary:
      "Ansh’s personal feed sharing raw Figma iterations, motion experiments, and day-to-day studio perspective.",
    contentPreviewTag: "Process · Personal Craft",
    href: SITE.founder.instagram,
    cta: `Follow ${SITE.founder.instagramHandle}`,
    previewPhoto: PROJECT_PHOTOS["ansh-kapila-anchoring"],
  },
];

/**
 * Cobalt-Structured 3-Column Bento Showcase for Intent Studios' 3 Social Channels:
 * Official Instagram + LinkedIn SVG badges, visual content preview frames,
 * and 800ms scroll-entry animation at 10% viewport.
 */
export function OnlinePresenceSection() {
  return (
    <section
      aria-labelledby="online-presence-heading"
      className="relative overflow-hidden border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#111111] py-16 lg:py-24 transition-colors duration-200"
    >
      <div className="intent-container space-y-12">
        {/* Editorial 2-Column Header */}
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-3">
            <SectionEyebrow>Our content engine</SectionEyebrow>
            <h2
              id="online-presence-heading"
              className="type-h2 text-[#111111] dark:text-white"
            >
              Where we share{" "}
              <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                work &amp; thinking.
              </span>
            </h2>
          </div>

          <p className="type-p2 max-w-md text-[#52504C] dark:text-[#A3A09A] lg:text-right">
            Follow our teardowns, conversion playbooks, and behind-the-scenes
            craft across Instagram and LinkedIn.
          </p>
        </ScrollReveal>

        {/* 3-Column Social Showcase Grid with Official Logos + Content Preview Frames */}
        <div className="grid gap-6 md:grid-cols-3">
          {SOCIAL_CHANNELS.map((channel, idx) => (
            <ScrollReveal key={channel.id} delay={idx * 0.1}>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex h-full flex-col justify-between rounded-[16px] border border-[#111111]/10 dark:border-white/10",
                  "bg-white dark:bg-[#181817] p-4 sm:p-5",
                  "transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "hover:-translate-y-1.5 hover:border-[#111111]/22 dark:hover:border-white/25 hover:shadow-[0_24px_50px_-20px_rgba(17,17,17,0.16)]",
                  "focus-visible:outline-2 focus-visible:outline-[#F24E1E]"
                )}
              >
                <div className="space-y-4">
                  {/* Top Bar: Official Platform Logo + Name + Handle */}
                  <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#111111]/[0.07] dark:border-white/[0.08] bg-[#F7F4F1] dark:bg-[#1F1E1C] px-3.5 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {channel.platform === "linkedin" ? (
                        <LinkedInOfficialLogo />
                      ) : (
                        <InstagramOfficialLogo idSuffix={channel.id} />
                      )}
                      <div className="min-w-0">
                        <span className="block text-[13.5px] font-semibold leading-tight text-[#111111] dark:text-white truncate">
                          {channel.platformLabel}
                        </span>
                        <span className="block text-[12px] leading-tight text-[#52504C] dark:text-[#A3A09A] truncate">
                          {channel.handle}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#111111]/10 dark:border-white/12 bg-white dark:bg-[#181817] px-2.5 py-1 text-[11px] font-medium text-[#52504C] dark:text-[#A3A09A]">
                      {channel.role}
                    </span>
                  </div>

                  {/* Visual Content Preview Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#181817]">
                    <img
                      src={channel.previewPhoto.src}
                      width={channel.previewPhoto.width}
                      height={channel.previewPhoto.height}
                      alt={`${channel.platformLabel} — ${channel.headline}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 rounded-[8px] border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {channel.contentPreviewTag}
                    </span>
                  </div>

                  {/* Editorial Copy */}
                  <div className="space-y-1.5 px-1">
                    <h3 className="type-h3 text-[#111111] dark:text-white transition-colors group-hover:text-[#F24E1E]">
                      {channel.headline}
                    </h3>
                    <p className="type-p2 text-[14px] leading-[21px] text-[#52504C] dark:text-[#A3A09A]">
                      {channel.summary}
                    </p>
                  </div>
                </div>

                {/* Bottom Secondary-Style Glassmorphic Action Pill */}
                <div className="mt-5 px-1 pt-1">
                  <span className="inline-flex h-[40px] items-center gap-2 rounded-full border border-[#111111]/18 bg-white/40 px-4 text-[13px] font-medium text-[#111111] backdrop-blur-md transition-[background-color,border-color,color] duration-200 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white dark:border-white/20 dark:bg-white/[0.06] dark:text-white dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-[#111111]">
                    <span>{channel.cta}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
