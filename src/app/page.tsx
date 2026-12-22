import type { Metadata } from "next";
import { HOME_FAQ, SITE } from "@/data/site";
import { HeroSection } from "@/components/home/HeroSection";
import { LogoMarqueeSection } from "@/components/home/LogoMarqueeSection";
import { ProblemBentoSection } from "@/components/home/ProblemBentoSection";
import { WorkShowcaseSection } from "@/components/home/WorkShowcaseSection";
import { ClientQuoteOrbitSection } from "@/components/home/ClientQuoteOrbitSection";
import { ServicesDeckSection } from "@/components/home/ServicesDeckSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { WhoWeHelpScarletSection } from "@/components/home/WhoWeHelpScarletSection";
import { FounderIslandSection } from "@/components/home/FounderIslandSection";
import { FounderCircleBentoSection } from "@/components/home/FounderCircleBentoSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { OnlinePresenceSection } from "@/components/home/OnlinePresenceSection";
import { ClosingBand } from "@/components/sections/ClosingBand";

export const metadata: Metadata = {
  title: "Intent Studios — AI-Powered Creative & Digital Product Studio",
  description:
    "We design for conversion, not just for looks. Websites, digital products, brand identity systems, and art-directed AI content for startups and growing businesses.",
  alternates: {
    canonical: `${SITE.url}/`,
  },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Header (layout) + 2. Hero + 3. Proof Bar */}
      <HeroSection />

      {/* Dual-Row Brand Logo Marquee (Taffy-style colorless-to-color + service pill on hover) */}
      <LogoMarqueeSection />

      {/* 4. The Problem (Buyer Quotes) + What We Do & Don't (Wireframe Block 2 Bento) */}
      <ProblemBentoSection />

      {/* 5. Related Work: Kontra-inspired Unequal Brick Grid */}
      <WorkShowcaseSection />

      {/* 6. Service Cards, Goal Chips (Dark #111111 Band with Dark Glassmorphism) */}
      <ServicesDeckSection />

      {/* 7. Client Quote / Trusted by Proof (Directly below Services, above How We Work) */}
      <ClientQuoteOrbitSection />

      {/* 8. How We Work (From First Call to Shipped Product in Four Steps) */}
      <HowWeWorkSection showEyebrow={false} />

      {/* 9. Who We Help (Scarlet-style 3-column interactive selector, replacing Honest Fit Check) */}
      <WhoWeHelpScarletSection />

      {/* 10. About the Founder Full-Width Orange Island */}
      <FounderIslandSection />

      {/* 10. Intent Circle Community Bento Grid */}
      <FounderCircleBentoSection />

      {/* 11. Homepage FAQ */}
      <FaqSection items={HOME_FAQ} />

      {/* 11b. Online Presence / Content Engine (Taffy 4-Column Interactive Reference Structure) */}
      <OnlinePresenceSection />

      {/* 12. Closing Band (Wireframe Block 8 dark centered CTA) + 13. Footer (layout) */}
      <ClosingBand />
    </>
  );
}
