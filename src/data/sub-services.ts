import type { ServiceSlug } from "./services";
import type { FaqItem } from "./site";
import { PHOTOS, type LocalPhotoAsset } from "./media";

export interface SubServicePageData {
  parentSlug: ServiceSlug;
  parentName: string;
  slug: string;
  href: string;
  name: string;
  shortTag: string;
  h1: string;
  intro: string;
  timeline: string;
  photo: LocalPhotoAsset;
  highlights: { title: string; detail: string }[];
  deliverables: string[];
  steps: { step: string; title: string; detail: string }[];
  faqs: FaqItem[];
}

export const SUB_SERVICES: SubServicePageData[] = [
  // ── WEBSITE DESIGN & BUILD SUB-SERVICES ─────────────────────────────────
  {
    parentSlug: "website-design",
    parentName: "Website Design & Build",
    slug: "landing-pages",
    href: "/services/website-design/landing-pages/",
    name: "Conversion Landing Pages",
    shortTag: "Websites",
    h1: "Campaign landing pages built to convert paid and social traffic.",
    intro:
      "Focused, message-matched launch pages engineered to capture high-intent visitors, answer buyer objections fast, and drive booked calls or checkouts.",
    timeline: "1–2 weeks",
    photo: PHOTOS.darkLightTunnel,
    highlights: [
      {
        title: "Above-the-fold clarity",
        detail: "Visitors understand your offer, proof, and next step within five seconds of landing.",
      },
      {
        title: "Sub-second static speed",
        detail: "Lightweight Next.js or Framer builds that never waste paid ad clicks on slow loading.",
      },
      {
        title: "Analytics & event tracking",
        detail: "Clean CTA, scroll, and form-conversion tracking wired in before your campaign goes live.",
      },
    ],
    deliverables: [
      "Conversion Wireframe & Offer Framing",
      "Custom Desktop + Mobile UI Design",
      "Production Build & Form/Calendar Integration",
      "Speed QA & Event Tracking Setup",
    ],
    steps: [
      { step: "01", title: "Offer & Objection Audit", detail: "Lock headline angle, proof points, and CTA flow." },
      { step: "02", title: "High-Craft Visual Design", detail: "Design responsive desktop & mobile layouts in Figma." },
      { step: "03", title: "Build & Launch QA", detail: "Ship fast code with clean SEO, forms, and analytics." },
    ],
    faqs: [
      {
        question: "How quickly can a campaign landing page go live?",
        answer: "Most focused single-offer landing pages ship in 7 to 14 days from kickoff to live URL.",
      },
      {
        question: "Can you integrate our CRM or booking calendar?",
        answer: "Yes. We connect Cal.com, Calendly, HubSpot, Klaviyo, or custom webhooks cleanly.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design & Build",
    slug: "seo",
    href: "/services/website-design/seo/",
    name: "SEO & Technical Search Optimization",
    shortTag: "Websites · SEO",
    h1: "Technical SEO & search architecture built for compounding organic traffic.",
    intro:
      "Clean site architecture, Core Web Vitals optimization, structured schema, and high-intent keyword landing pages so qualified buyers find you without relying solely on paid ads.",
    timeline: "2–4 weeks (or monthly)",
    photo: PHOTOS.stackedBooks,
    highlights: [
      {
        title: "Technical & Core Web Vitals foundation",
        detail: "Clean HTML semantics, canonical URLs, XML sitemaps, crawlability, and fast mobile LCP/CLS.",
      },
      {
        title: "High-intent page & keyword architecture",
        detail: "Service, industry, and solution pages structured around the exact phrases real buyers search.",
      },
      {
        title: "Structured schema & on-page precision",
        detail: "JSON-LD structured data, metadata systems, internal linking, and clean 301 redirect maps.",
      },
    ],
    deliverables: [
      "Full Technical SEO & Crawl Audit",
      "Keyword & Page Sitemap Architecture",
      "On-Page Metadata, Canonicals & Schema Markup",
      "Core Web Vitals & Speed Optimization",
    ],
    steps: [
      { step: "01", title: "Crawl & Keyword Audit", detail: "Identify technical bottlenecks and high-intent search gaps." },
      { step: "02", title: "Architecture & On-Page Fixes", detail: "Implement metadata, schema, internal links, and speed fixes." },
      { step: "03", title: "Indexing & Tracking", detail: "Verify Search Console indexing, sitemaps, and ranking baselines." },
    ],
    faqs: [
      {
        question: "Can SEO be bundled with a new website build or done on our existing site?",
        answer: "Both. Every website we build ships with strong technical SEO baked in, and we also run standalone SEO & technical search overhauls for existing Next.js, Shopify, Webflow, and WordPress sites.",
      },
      {
        question: "Do you handle redirects when redesigning or migrating a site?",
        answer: "Yes. We map every legacy URL and configure clean 301 redirects so you preserve existing search equity.",
      },
    ],
  },

  // ── PRODUCT & APP DESIGN SUB-SERVICES ───────────────────────────────────
  {
    parentSlug: "product-design",
    parentName: "Product & App Design",
    slug: "saas-web-apps",
    href: "/services/product-design/saas-web-apps/",
    name: "SaaS & Web App Interfaces",
    shortTag: "Product",
    h1: "Calm, high-precision SaaS & web app interfaces built for daily use.",
    intro:
      "Data-dense dashboards, multi-role workflows, and zero-to-one MVP interfaces structured for speed, clarity, and effortless engineering handoff.",
    timeline: "4–8 weeks",
    photo: PHOTOS.darkLightTunnel,
    highlights: [
      {
        title: "Workflow-first IA",
        detail: "Cut clicks and cognitive noise across tables, filters, modals, and multi-step settings.",
      },
      {
        title: "Complete edge-state coverage",
        detail: "Every screen ships with empty, loading, error, and permission states accounted for.",
      },
      {
        title: "Engineering-ready Figma specs",
        detail: "Tokenized Auto Layout components built to map 1:1 to React and Tailwind.",
      },
    ],
    deliverables: [
      "User Flows & Information Architecture",
      "Core Dashboard & Workflow Screens",
      "Clickable Prototype for Validation",
      "Component & State Handover Specs",
    ],
    steps: [
      { step: "01", title: "Workflow Mapping", detail: "Audit core user jobs, roles, and friction points." },
      { step: "02", title: "Interface & Prototype", detail: "Design core screens and validate interactively." },
      { step: "03", title: "System & Dev Handoff", detail: "Deliver tokenized components and edge states." },
    ],
    faqs: [
      {
        question: "Can you work directly with our in-house engineers?",
        answer: "Yes. We collaborate in Figma, Linear, or GitHub so developers get unambiguous specs.",
      },
    ],
  },
  {
    parentSlug: "product-design",
    parentName: "Product & App Design",
    slug: "mobile-apps",
    href: "/services/product-design/mobile-apps/",
    name: "Mobile App UI/UX",
    shortTag: "Product",
    h1: "Thumb-friendly iOS & Android apps designed for retention.",
    intro:
      "Tactile consumer, wellness, and SaaS companion apps crafted around native ergonomics, clear habit loops, and crisp light/dark themes.",
    timeline: "4–6 weeks",
    photo: PHOTOS.sunlitLamp,
    highlights: [
      {
        title: "Native ergonomic patterns",
        detail: "Bottom-sheet actions, safe-area spacing, and 44px+ touch targets built for one-handed use.",
      },
      {
        title: "Interactive motion prototypes",
        detail: "Test transitions and gestures on a real device before writing native code.",
      },
      {
        title: "App Store launch visuals",
        detail: "Cohesive preview screens and icons aligned with your product interface.",
      },
    ],
    deliverables: [
      "Mobile Navigation & Core Flows",
      "iOS / Android Screen Library",
      "Interactive Device Prototype",
      "Dark & Light Mode Specifications",
    ],
    steps: [
      { step: "01", title: "Core Loop & Flows", detail: "Define onboarding, daily actions, and retention loops." },
      { step: "02", title: "UI & Motion", detail: "Craft screens, states, and micro-interaction specs." },
      { step: "03", title: "Handoff & QA", detail: "Support React Native / Swift / Flutter implementation." },
    ],
    faqs: [
      {
        question: "Do you design for both iOS and Android?",
        answer: "Yes — we design unified cross-platform systems while respecting platform-specific navigation conventions.",
      },
    ],
  },
  {
    parentSlug: "product-design",
    parentName: "Product & App Design",
    slug: "design-systems",
    href: "/services/product-design/design-systems/",
    name: "Design Systems & Tokens",
    shortTag: "Product",
    h1: "Tokenized design systems that double engineering shipping speed.",
    intro:
      "Three-layer token architectures (primitive → semantic → component) and accessible Figma component libraries built to keep every screen consistent as your team scales.",
    timeline: "2–4 weeks",
    photo: PHOTOS.scatteredCard,
    highlights: [
      {
        title: "Three-layer token architecture",
        detail: "Clean color, spacing, radius, and typography tokens ready for CSS variables or Tailwind.",
      },
      {
        title: "Accessible component variants",
        detail: "WCAG AA contrast, keyboard focus states, hover/active/disabled variants built in.",
      },
      {
        title: "Light & Dark mode parity",
        detail: "Semantic surface and ink tokens so switching themes never breaks legibility.",
      },
    ],
    deliverables: [
      "Color, Type, Spacing & Radius Tokens",
      "Auto Layout Figma Component Library",
      "Interactive States & Accessibility Rules",
      "Usage Documentation & Code Mapping",
    ],
    steps: [
      { step: "01", title: "UI Inventory & Audit", detail: "Consolidate inconsistent components and styles." },
      { step: "02", title: "Token & Component Build", detail: "Build scalable Figma variables and variants." },
      { step: "03", title: "Documentation & Sync", detail: "Align naming 1:1 with your frontend codebase." },
    ],
    faqs: [
      {
        question: "Can you audit and clean up an existing messy Figma file?",
        answer: "Yes. We frequently consolidate legacy files into a clean, tokenized component library without halting feature work.",
      },
    ],
  },
  {
    parentSlug: "product-design",
    parentName: "Product & App Design",
    slug: "ux-audits",
    href: "/services/product-design/ux-audits/",
    name: "Onboarding & UX Audits",
    shortTag: "Product",
    h1: "Fix the first three minutes so signups activate instead of churning.",
    intro:
      "Focused heuristic audits and rapid redesign sprints targeting signup drop-off, confusing setup flows, and cluttered core screens.",
    timeline: "1–3 weeks",
    photo: PHOTOS.studioNotebook,
    highlights: [
      {
        title: "Heuristic & funnel diagnosis",
        detail: "Pinpoint exact friction points where users hesitate, get confused, or abandon.",
      },
      {
        title: "Redesigned activation flow",
        detail: "We don't just hand over a PDF — we redesign the actual high-impact screens in Figma.",
      },
      {
        title: "Prioritized quick wins",
        detail: "Ranked fixes your engineers can ship in days to lift activation immediately.",
      },
    ],
    deliverables: [
      "Heuristic & Drop-Off UX Audit",
      "Redesigned Onboarding & Activation Screens",
      "Interactive Clickable Prototype",
      "Prioritized Engineering Action List",
    ],
    steps: [
      { step: "01", title: "Teardown & Diagnosis", detail: "Walk through every screen like a first-time user." },
      { step: "02", title: "Targeted Redesign", detail: "Simplify flows, copy, and visual hierarchy." },
      { step: "03", title: "Clickable Handover", detail: "Deliver ready-to-build screens and priorities." },
    ],
    faqs: [
      {
        question: "Do we get redesigned screens or just a critique document?",
        answer: "You get both: a sharp friction teardown plus redesigned, ready-to-build Figma screens for your highest-impact flow.",
      },
    ],
  },

  // ── BRAND IDENTITY SUB-SERVICES (INCLUDING GRAPHIC DESIGN & COPYWRITING) ─
  {
    parentSlug: "brand-identity",
    parentName: "Brand Identity",
    slug: "visual-identity",
    href: "/services/brand-identity/visual-identity/",
    name: "Visual Identity & Logo Systems",
    shortTag: "Branding",
    h1: "Distinctive logo systems & brand identities built for digital-first teams.",
    intro:
      "Geometric wordmarks, custom brand marks, typography, and color architecture crafted to make your business unmistakable across web, product, and social.",
    timeline: "2–4 weeks",
    photo: PHOTOS.paperEdgesDark,
    highlights: [
      {
        title: "Complete logo suite",
        detail: "Primary wordmark, icon mark, responsive lockups, and light/dark variants.",
      },
      {
        title: "Typography & color architecture",
        detail: "High-contrast palettes and font pairings built to hold together on every screen.",
      },
      {
        title: "Practical brand guidelines",
        detail: "A clear, usable visual playbook your team can apply on day one.",
      },
    ],
    deliverables: [
      "Visual Direction & Moodboards",
      "Primary Wordmark & Icon Suite (SVG/EPS/PDF)",
      "Color, Type & Grid Guidelines",
      "Practical Brand System Book",
    ],
    steps: [
      { step: "01", title: "Positioning & Direction", detail: "Align on visual territory and brand personality." },
      { step: "02", title: "Identity System Craft", detail: "Develop logo marks, typography, and color rules." },
      { step: "03", title: "Brand Book & Master Pack", detail: "Export vector masters and living Figma guidelines." },
    ],
    faqs: [
      {
        question: "What file formats do we receive at handover?",
        answer: "Full vector masters (SVG, EPS, PDF), PNGs for light/dark use, font specs, and an editable Figma brand system.",
      },
    ],
  },
  {
    parentSlug: "brand-identity",
    parentName: "Brand Identity",
    slug: "graphic-design",
    href: "/services/brand-identity/graphic-design/",
    name: "Posters, Banners & Graphic Design",
    shortTag: "Branding · Graphic Design",
    h1: "High-impact posters, banners, pitch decks & campaign graphic design.",
    intro:
      "Sharp, on-brand graphic design for print and digital surfaces — from event posters, outdoor banners, and standees to investor pitch decks, brochures, and promotional campaign creatives.",
    timeline: "1–2 weeks",
    photo: PHOTOS.scatteredCard,
    highlights: [
      {
        title: "Print & outdoor ready",
        detail: "Posters, hoardings, event banners, standees, flyers, and brochures delivered in CMYK print-ready specs.",
      },
      {
        title: "Pitch decks & brand collateral",
        detail: "Investor decks, sales one-pagers, and corporate profiles structured for instant executive clarity.",
      },
      {
        title: "Digital & campaign graphics",
        detail: "Web banners, YouTube thumbnails, ad creatives, and launch visuals locked to your brand identity.",
      },
    ],
    deliverables: [
      "Event Posters, Banners & Print Collateral (CMYK / Print-Ready)",
      "Pitch Decks, Brochures & Company Profiles",
      "Digital Ad Banners & Campaign Graphics",
      "Editable Source Files (Illustrator / Figma / PDF)",
    ],
    steps: [
      { step: "01", title: "Brief & Dimensions", detail: "Confirm print/digital specs, copy hierarchy, and visual direction." },
      { step: "02", title: "Concept & Layout", detail: "Craft high-contrast layouts tuned for visibility and impact." },
      { step: "03", title: "Print & Digital Export", detail: "Deliver bleed-ready CMYK files and crisp web exports." },
    ],
    faqs: [
      {
        question: "Do you deliver print-ready files with bleed and CMYK profiles?",
        answer: "Yes. Every poster, banner, flyer, and brochure ships with proper bleed, trim marks, and CMYK print profiles ready for your printer.",
      },
      {
        question: "Can we book a bundle of posters, banners, and pitch deck slides together?",
        answer: "Yes — bundling collateral keeps every touchpoint visually cohesive and turns around faster.",
      },
    ],
  },
  {
    parentSlug: "brand-identity",
    parentName: "Brand Identity",
    slug: "content-copywriting",
    href: "/services/brand-identity/content-copywriting/",
    name: "LinkedIn & Social Copywriting",
    shortTag: "Branding · Copywriting",
    h1: "Sharp LinkedIn content & social copywriting that builds real authority.",
    intro:
      "Founder-voice LinkedIn posts, carousel scripts, brand messaging, and social media copywriting written to turn silent readers into inbound conversations — zero generic AI fluff.",
    timeline: "1–2 weeks (or monthly)",
    photo: PHOTOS.studioNotebook,
    highlights: [
      {
        title: "LinkedIn thought leadership",
        detail: "Scroll-stopping hooks, sharp positioning stories, and authority posts written in your real voice.",
      },
      {
        title: "Social media & carousel copy",
        detail: "Tight slide-by-slide narrative copy for Instagram carousels, LinkedIn docs, and campaign captions.",
      },
      {
        title: "Brand voice & messaging matrix",
        detail: "Clear tone rules, value propositions, and repeatable content pillars so every post sounds like you.",
      },
    ],
    deliverables: [
      "Brand Voice & Messaging Pillars",
      "LinkedIn Founder Posts & Thought-Leadership Series",
      "Carousel & Social Caption Copywriting",
      "Hook Bank & Content Calendar Blueprint",
    ],
    steps: [
      { step: "01", title: "Voice & Positioning Capture", detail: "Extract your real opinions, client stories, and market angle." },
      { step: "02", title: "Drafting & Hook Polish", detail: "Write crisp, scannable posts built for saves and DMs." },
      { step: "03", title: "Review & Publishing Cadence", detail: "Deliver ready-to-post copy paired with visual cues." },
    ],
    faqs: [
      {
        question: "Will the LinkedIn posts sound robotic or obviously AI-written?",
        answer: "Never. We interview you or mine your real project notes so every post carries your authentic perspective, concrete proof, and sharp human rhythm.",
      },
    ],
  },
  {
    parentSlug: "brand-identity",
    parentName: "Brand Identity",
    slug: "packaging-collateral",
    href: "/services/brand-identity/packaging-collateral/",
    name: "Packaging & Brand Collateral",
    shortTag: "Branding",
    h1: "Tactile packaging & unboxing systems built to stand out on shelf and screen.",
    intro:
      "D2C packaging hierarchy, label design, unboxing inserts, and print-ready dielines crafted to justify your price point and earn organic shares.",
    timeline: "2–4 weeks",
    photo: PHOTOS.cosmeticBottle,
    highlights: [
      {
        title: "Shelf & camera presence",
        detail: "Clean typographic hierarchy that reads cleanly in person and in product photography.",
      },
      {
        title: "Print-ready dielines",
        detail: "Production-checked packaging layouts, foil/emboss specs, and vendor-ready files.",
      },
      {
        title: "Complete unboxing touchpoints",
        detail: "Thank-you cards, sleeves, stickers, and shipper boxes aligned to one system.",
      },
    ],
    deliverables: [
      "Primary Packaging & Label Design",
      "Production Dielines & Print Specs",
      "Unboxing Inserts & Brand Collateral",
      "3D / Studio Mockup Previews",
    ],
    steps: [
      { step: "01", title: "Dieline & Material Spec", detail: "Review packaging dimensions, substrates, and finish options." },
      { step: "02", title: "Packaging Concepting", detail: "Design front/back hierarchy and realistic mockups." },
      { step: "03", title: "Pre-Press Handover", detail: "Deliver print-ready files directly for manufacturing." },
    ],
    faqs: [
      {
        question: "Can you coordinate packaging design with our website and product shoots?",
        answer: "Yes — many D2C brands pair packaging with our storefront and AI product staging for a unified launch.",
      },
    ],
  },

  // ── CONTENT & SOCIAL SUB-SERVICES (EXACT 4 REQUESTED) ───────────────────
  {
    parentSlug: "content-social",
    parentName: "Content & Social",
    slug: "social-media-management",
    href: "/services/content-social/social-media-management/",
    name: "Social Media Management",
    shortTag: "Content & Social",
    h1: "End-to-end social media management with studio-grade visual consistency.",
    intro:
      "Structured content calendars, cohesive feed architecture, reels & carousel production, and consistent publishing that keeps your brand sharp and connected to your offer every week.",
    timeline: "Monthly retainer",
    photo: PHOTOS.sunlitLamp,
    highlights: [
      {
        title: "Content strategy & calendar",
        detail: "Planned weekly mix of authority, product proof, and conversion posts across Instagram & LinkedIn.",
      },
      {
        title: "On-brand visual production",
        detail: "Carousels, static graphics, reel covers, and captions locked to your brand identity.",
      },
      {
        title: "Consistent publishing & iteration",
        detail: "Reliable scheduling, performance review, and monthly creative refinement.",
      },
    ],
    deliverables: [
      "Monthly Content Strategy & Editorial Calendar",
      "Custom Carousels, Visual Posts & Reel Covers",
      "Captions, Hooks & Hashtag Architecture",
      "Scheduling & Monthly Performance Review",
    ],
    steps: [
      { step: "01", title: "Feed Audit & Pillars", detail: "Define content pillars, visual grid rules, and cadence." },
      { step: "02", title: "Monthly Batch Production", detail: "Produce and approve visuals, edits, and copy upfront." },
      { step: "03", title: "Publish & Optimize", detail: "Schedule consistently and double down on top performers." },
    ],
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer: "Primarily Instagram and LinkedIn, with optional cross-posting to YouTube Shorts and X depending on your audience.",
      },
    ],
  },
  {
    parentSlug: "content-social",
    parentName: "Content & Social",
    slug: "faceless-channels",
    href: "/services/content-social/faceless-channels/",
    name: "Faceless YouTube & Content Channels",
    shortTag: "Content · Faceless",
    h1: "High-retention faceless YouTube & short-form content channels.",
    intro:
      "End-to-end production for faceless YouTube, Instagram, and TikTok channels — pairing sharp scripting, studio-grade AI visuals, custom motion graphics, sound design, and click-worthy thumbnails.",
    timeline: "1–2 weeks setup · Monthly batch",
    photo: PHOTOS.darkLightTunnel,
    highlights: [
      {
        title: "Retention-engineered storytelling",
        detail: "Tight hooks, visual pattern interrupts every few seconds, and clean pacing built for watch time.",
      },
      {
        title: "Art-directed AI + motion visuals",
        detail: "Custom visual worlds, kinetic typography, and sound design that stand out from generic template channels.",
      },
      {
        title: "Thumbnail & packaging craft",
        detail: "High-CTR thumbnail systems and channel branding designed for instant recognizability.",
      },
    ],
    deliverables: [
      "Channel Visual Identity & Thumbnail System",
      "Script Structure & Retention Pacing",
      "AI-Led Visuals, Motion Graphics & Sound Design",
      "Long-Form YouTube & Short-Form Vertical Cuts",
    ],
    steps: [
      { step: "01", title: "Niche & Visual Style", detail: "Lock channel aesthetic, voiceover tone, and visual rules." },
      { step: "02", title: "Production Pipeline", detail: "Script, generate art-directed visuals, animate, and grade." },
      { step: "03", title: "Packaging & Delivery", detail: "Ship final exports with matching high-CTR thumbnails." },
    ],
    faqs: [
      {
        question: "Do you produce both long-form YouTube videos and Shorts/Reels?",
        answer: "Yes. We build repeatable pipelines for long-form YouTube episodes, vertical Shorts/Reels, or both together.",
      },
    ],
  },
  {
    parentSlug: "content-social",
    parentName: "Content & Social",
    slug: "ugc-brand-ads",
    href: "/services/content-social/ugc-brand-ads/",
    name: "UGC & Brand Advertisements",
    shortTag: "Content · Ads & UGC",
    h1: "Scroll-stopping UGC & brand advertisements engineered for ROAS.",
    intro:
      "Performance-focused UGC-style ad creatives, AI-led product commercials, and high-contrast paid social variations built to test hooks fast and lift click-through rates.",
    timeline: "1–2 weeks",
    photo: PHOTOS.cosmeticBottle,
    highlights: [
      {
        title: "Hook & angle testing variants",
        detail: "Multiple opening hooks and CTA variations per ad concept so your media buyer can scale winners.",
      },
      {
        title: "Art-directed product commercials",
        detail: "Photorealistic product staging, dynamic camera motion, and crisp brand typography without six-figure shoot budgets.",
      },
      {
        title: "Multi-ratio ad delivery",
        detail: "Ready-to-run 9:16, 4:5, and 1:1 exports formatted cleanly for Meta, Instagram, and YouTube Ads.",
      },
    ],
    deliverables: [
      "Ad Concepting & Conversion Scripts",
      "UGC-Style & Brand Commercial Video Ads",
      "Multiple Hook & CTA Testing Variations",
      "Meta / Reels / Shorts Aspect Ratio Pack",
    ],
    steps: [
      { step: "01", title: "Offer & Hook Matrix", detail: "Identify top buyer pain points and winning ad angles." },
      { step: "02", title: "Creative & Motion Production", detail: "Produce polished UGC-style and brand-led video creatives." },
      { step: "03", title: "Variations & Ad Export", detail: "Deliver clean multi-format files ready for ad manager." },
    ],
    faqs: [
      {
        question: "Can you deliver multiple hook variations for A/B testing?",
        answer: "Yes. Every ad batch can include 2–3 distinct opening hooks so you can test and lower CPA faster.",
      },
    ],
  },
  {
    parentSlug: "content-social",
    parentName: "Content & Social",
    slug: "motion-talking-head",
    href: "/services/content-social/motion-talking-head/",
    name: "Advanced Motion Graphic Talking Head",
    shortTag: "Content · Motion",
    h1: "Advanced motion-graphic talking head videos that command attention.",
    intro:
      "Turn raw founder or consultant talking-head footage into high-retention, broadcast-grade video essays and reels — with custom kinetic typography, UI/diagram callouts, smooth pacing, and sound design.",
    timeline: "1–2 weeks (or monthly batch)",
    photo: PHOTOS.coffeePourWarm,
    highlights: [
      {
        title: "Custom motion graphics & callouts",
        detail: "Bespoke animated charts, UI zooms, visual metaphors, and kinetic typography — never generic auto-captions.",
      },
      {
        title: "Cinema color grading & sound design",
        detail: "Clean audio mastering, subtle whooshes/risers, and brand-locked color grading that elevates raw camera footage.",
      },
      {
        title: "Built for founders & consultants",
        detail: "Simply record raw footage on your camera or phone — we handle pacing, storytelling polish, and final delivery.",
      },
    ],
    deliverables: [
      "Narrative Cut & Retention Pacing",
      "Custom After Effects Motion Graphics & Callouts",
      "Kinetic Typography & Branded Captions",
      "Color Grading, Audio Polish & Sound Design",
    ],
    steps: [
      { step: "01", title: "Raw Footage & Direction", detail: "Upload raw talking-head clips and key talking points." },
      { step: "02", title: "Cut & Custom Motion", detail: "Build tight pacing, animated visual aids, and typography." },
      { step: "03", title: "Grade, Sound & Delivery", detail: "Master audio, color grade, and export in 4K / 9:16." },
    ],
    faqs: [
      {
        question: "What do I need to send to get started?",
        answer: "Just your raw talking-head footage (phone or studio camera) and any reference points — we handle the cut, custom motion graphics, grading, and sound.",
      },
    ],
  },
];

export function getSubService(
  parentSlug: string,
  subSlug: string
): SubServicePageData | undefined {
  return SUB_SERVICES.find(
    (item) => item.parentSlug === parentSlug && item.slug === subSlug
  );
}
