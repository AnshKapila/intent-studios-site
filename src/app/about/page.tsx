import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  SITE,
  STUDIO_PRINCIPLES,
  HOME_FIT_LIST,
  PROCESS_STAGE_TIMELINES,
} from "@/data/site";
import { getFeaturedProjects } from "@/data/projects";
import { PHOTOS } from "@/data/media";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { IntentCircleTeaser } from "@/components/sections/IntentCircleTeaser";
import { ClosingBand } from "@/components/sections/ClosingBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Ansh Kapila and the senior team behind Intent Studios — an AI-powered creative and digital product studio built for conversion.",
  alternates: {
    canonical: `${SITE.url}/about/`,
  },
};

interface TeamMember {
  name: string;
  role: string;
  focus: string;
  bio: string;
  photo?: string;
  initials: string;
  links?: { label: string; href: string }[];
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: SITE.founder.name,
    role: SITE.founder.role,
    focus: "Strategy · Creative Direction · Architecture",
    bio: "Leads positioning, creative direction, and direct client partnership from kickoff through launch.",
    photo: "/images/founder-ansh.jpg",
    initials: "AK",
    links: [
      { label: "Instagram", href: SITE.founder.instagram },
      { label: "LinkedIn", href: SITE.founder.linkedin },
    ],
  },
  {
    name: "Product & UI/UX",
    role: "Senior Product Design Lead",
    focus: "SaaS Interfaces · Design Systems · Prototypes",
    bio: "Translates complex workflows into calm, tokenized interfaces engineered for adoption and retention.",
    initials: "UX",
  },
  {
    name: "Web Engineering",
    role: "Full-Stack Frontend Lead",
    focus: "Next.js · Shopify · Motion & SEO",
    bio: "Ships fast, accessible production builds with zero handoff drift between Figma and live code.",
    initials: "FE",
  },
  {
    name: "AI & Visual Direction",
    role: "Content & Art Direction Lead",
    focus: "AI Product Shoots · Brand Visuals · Social",
    bio: "Crafts art-directed product imagery, campaign kits, and cohesive social systems at modern speed.",
    initials: "AD",
  },
];

const FOUNDER_HIGHLIGHTS = [
  {
    label: "Partnership model",
    value: "Direct founder access",
  },
  {
    label: "Core disciplines",
    value: "Brand · Web · Product · AI",
  },
  {
    label: "Standard",
    value: "Conversion over decoration",
  },
];

export default function AboutPage() {
  const featuredWork = getFeaturedProjects();
  const studioPhoto = PHOTOS.scatteredCard;

  return (
    <>
      {/* 1. Unified 12-Column Split Hero (matches Services & Work hero structure) */}
      <section className="bg-[#F7F4F1] pt-28 pb-10 dark:bg-[#181817] sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 transition-colors duration-200">
        <div className="intent-container">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium leading-5 text-[#F24E1E]">
                About / Intent Studios
              </p>
              <h1 className="type-h1 max-w-[650px] text-[#111111] dark:text-white">
                A founder-led studio for{" "}
                <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                  what comes next.
                </span>
              </h1>
              <p className="type-p1 mt-4 max-w-[560px] text-[#52504C] dark:text-[#A3A09A]">
                Work directly with Ansh Kapila and the team behind Intent Studios. We design brands, build websites and digital products, and art-direct AI content around what your customers need to do next.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={SITE.primaryCta.href} variant="primary" size="lg" showArrow>
                  {SITE.primaryCta.label}
                </Button>
                <a
                  href="#about-founder-section-heading"
                  className="type-p2 font-medium text-[#111111] underline underline-offset-4 dark:text-white"
                >
                  Meet Ansh
                </a>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E4DED8] dark:bg-[#262523] lg:col-span-6">
              <img
                src={studioPhoto.src}
                srcSet={studioPhoto.srcSet}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={studioPhoto.width}
                height={studioPhoto.height}
                alt={studioPhoto.alt}
                style={{
                  objectPosition: studioPhoto.objectPosition ?? "50% 50%",
                }}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. About the Founder (Ansh Kapila — Real Portrait + Personal Story) */}
      <section
        aria-labelledby="about-founder-section-heading"
        className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] py-16 sm:py-24 transition-colors duration-200"
      >
        <div className="intent-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column (5 cols): Real Founder Portrait Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#181817]">
                  <img
                    src="/images/founder-ansh.jpg"
                    width={576}
                    height={720}
                    alt="Ansh Kapila — Founder & Creative Director, Intent Studios"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-4 pb-1">
                  <div>
                    <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                      {SITE.founder.name}
                    </p>
                    <p className="type-p3 text-[#52504C] dark:text-[#A3A09A]">
                      {SITE.founder.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]">
                    <a
                      href={SITE.founder.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F24E1E]"
                    >
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={SITE.founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F24E1E]"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Founder Narrative & Direct Philosophy */}
            <div className="lg:col-span-7 space-y-6">
              <SectionEyebrow>Meet the founder</SectionEyebrow>
              <h2
                id="about-founder-section-heading"
                className="type-h2 text-[#111111] dark:text-white"
              >
                Hi, I’m{" "}
                <span className="font-editorial font-normal text-[#F24E1E] dark:text-[#FFD1C2]">
                  {SITE.founder.name}.
                </span>
              </h2>

              <p className="type-p1 text-[#111111] dark:text-white/90">
                I started Intent Studios to close the gap between sharp creative
                taste and execution that actually moves business numbers.
              </p>

              <div className="space-y-4 type-p2 text-[#52504C] dark:text-[#A3A09A]">
                {SITE.founder.longStory.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Structured Hairline Highlights */}
              <div className="grid gap-4 border-y border-[#111111]/10 dark:border-white/10 py-6 sm:grid-cols-3">
                {FOUNDER_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="type-p3 text-[#7C756D] dark:text-[#A3A09A]">
                      {item.label}
                    </p>
                    <p className="text-[15px] font-medium text-[#111111] dark:text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Button href={SITE.primaryCta.href} variant="primary" size="lg" showArrow>
                  {SITE.primaryCta.label}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Meet the Team (Whole Senior Studio Team) */}
      <section
        aria-labelledby="meet-the-team-heading"
        className="border-t border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] py-16 sm:py-24 transition-colors duration-200"
      >
        <div className="intent-container space-y-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <SectionEyebrow>Meet the team</SectionEyebrow>
              <h2
                id="meet-the-team-heading"
                className="type-h2 text-[#111111] dark:text-white"
              >
                A small team,{" "}
                <span className="font-editorial font-normal">
                  working directly with you.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="type-p2 max-w-xl text-[#52504C] dark:text-[#A3A09A]">
                You work directly with the people designing, engineering, and
                art-directing your project — no account-manager telephone game
                and no junior handoffs after the kickoff call.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="group flex flex-col rounded-[16px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#1F1E1C] p-3 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#111111]/18 dark:hover:border-white/20 hover:shadow-[0_16px_36px_-14px_rgba(17,17,17,0.12)] dark:hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.45)]"
              >
                {/* Top Portrait / Discipline Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#181817]">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      width={480}
                      height={600}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[#111111] p-5 text-white">
                      <span className="type-p3 text-[#FFD1C2]">
                        Intent Studios
                      </span>
                      <span className="type-h1 text-white/18 select-none">
                        {member.initials}
                      </span>
                      <span className="type-p3 text-white/65">
                        {member.focus}
                      </span>
                    </div>
                  )}
                </div>

                {/* Member Info */}
                <div className="flex flex-1 flex-col justify-between gap-4 px-2 pt-4 pb-2">
                  <div className="space-y-1.5">
                    <h3 className="type-h3 text-[#111111] dark:text-white">
                      {member.name}
                    </h3>
                    <p className="type-p3 text-[#F24E1E]">{member.role}</p>
                    <p className="type-p2 pt-1 text-[14px] leading-[22px] text-[#52504C] dark:text-[#A3A09A]">
                      {member.bio}
                    </p>
                  </div>

                  {member.links && member.links.length > 0 && (
                    <div className="flex items-center gap-4 border-t border-[#111111]/10 dark:border-white/10 pt-3 text-[13px] font-medium text-[#52504C] dark:text-[#A3A09A]">
                      {member.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-[#111111] dark:hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How We Think: Three Principles */}
      <section className="border-t border-[#111111]/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#111111] dark:text-white py-16 sm:py-24 transition-colors duration-200">
        <div className="intent-container space-y-10">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>How We Think</SectionEyebrow>
            <h2 className="type-h2 text-[#111111] dark:text-white">
              Three principles that guide every project.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-[16px] border border-[#111111]/10 dark:border-white/10 bg-[#F7F4F1] dark:bg-[#181817] p-7 space-y-3"
              >
                <span className="tabular-nums text-[13px] font-semibold text-[#F24E1E]">
                  {principle.number}
                </span>
                <h3 className="type-h3 text-[#111111] dark:text-white">
                  {principle.title}
                </h3>
                <p className="type-p2 text-[#52504C] dark:text-[#A3A09A]">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How We Work + Best Fit / Not a Fit */}
      <HowWeWorkSection
        fitList={HOME_FIT_LIST}
        stageTimelines={PROCESS_STAGE_TIMELINES}
      />

      {/* 6. Related Work */}
      <RelatedWorkSection
        projects={featuredWork}
        eyebrow="Proof of Craft"
        heading="Selected work across industries."
        surface="deep"
      />

      {/* 7. Intent Circle Teaser */}
      <IntentCircleTeaser />

      {/* 8. Closing Band */}
      <ClosingBand />
    </>
  );
}
