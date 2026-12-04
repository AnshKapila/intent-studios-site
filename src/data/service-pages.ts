import { PHOTOS, type LocalPhotoAsset } from "./media";
import type { ServiceSlug } from "./services";

export interface ServiceSubcategory {
  index: string;
  title: string;
  summary: string;
  microDeliverables: string[];
  photo: LocalPhotoAsset;
  href: string;
  ctaLabel: string;
}

export interface ServiceGalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  aspect: "wide" | "square" | "portrait";
  photo: LocalPhotoAsset;
}

export interface ServiceCapabilityBlock {
  index: string;
  title: string;
  detail: string;
  microDeliverables: string[];
  studioEdge: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  timeline: string;
  summary: string;
  milestone: string;
  photo: LocalPhotoAsset;
}

export interface ServicePageConfig {
  slug: ServiceSlug;
  galleryLayout: "website" | "product" | "brand" | "content";
  heroPhoto: LocalPhotoAsset;
  heroCaption: string;
  heroBadge: string;
  frictionLine: string;
  stackTags: string[];
  subcategoriesIntro: string;
  subcategories: ServiceSubcategory[];
  galleryIntro: string;
  gallery: ServiceGalleryItem[];
  capabilities: ServiceCapabilityBlock[];
  processIntro: string;
  processSteps: ServiceProcessStep[];
  engagementNote: string;
}

export const SERVICE_PAGE_CONFIGS: Record<ServiceSlug, ServicePageConfig> = {
  "website-design": {
    slug: "website-design",
    galleryLayout: "website",
    heroPhoto: PHOTOS.studioNotebook,
    heroCaption: "Conversion architecture, custom UI & production code",
    heroBadge: "Next.js · Shopify · Technical SEO",
    frictionLine: "15-minute call directly with Ansh — honest fit check, zero pitch decks.",
    stackTags: ["Next.js & React", "Shopify", "Tailwind & Tokens", "Framer Motion", "Headless CMS", "Technical SEO"],
    subcategoriesIntro:
      "Whether you are launching a flagship storefront, upgrading a B2B marketing site, or shipping a focused campaign funnel, we tailor the architecture to how your buyers decide.",
    subcategories: [
      {
        index: "01",
        title: "E-commerce Websites",
        summary:
          "Fast, editorial D2C storefronts engineered around mobile product discovery, clear storytelling, and frictionless add-to-cart flows.",
        microDeliverables: ["PDP Conversion UX", "Shopify / Headless Build", "Cart & Checkout Flow", "Mobile Speed Tuning"],
        photo: PHOTOS.cosmeticBottle,
        href: "/services/website-design/ecommerce/",
        ctaLabel: "Explore E-commerce Sites",
      },
      {
        index: "02",
        title: "Business & Brand Websites",
        summary:
          "High-trust digital flagships for startups, studios, gyms, and service firms that turn warm traffic into booked discovery calls.",
        microDeliverables: ["Positioning Hierarchy", "Case Study Architecture", "Lead & Booking Flows", "CMS Setup"],
        photo: PHOTOS.studioNotebook,
        href: "/services/website-design/business/",
        ctaLabel: "Explore Business Sites",
      },
      {
        index: "03",
        title: "Conversion Landing Pages",
        summary:
          "Focused, message-matched campaign and launch pages built to capture paid and social traffic without leaking clicks.",
        microDeliverables: ["Offer Framing", "Above-the-Fold Testing", "Fast Static Delivery", "Analytics Events"],
        photo: PHOTOS.darkLightTunnel,
        href: "/services/website-design/landing-pages/",
        ctaLabel: "Explore Landing Pages",
      },
      {
        index: "04",
        title: "SEO & Technical Search",
        summary:
          "Technical SEO, Core Web Vitals optimization, structured schema, and high-intent search architecture built for compounding organic traffic.",
        microDeliverables: ["Technical Crawl & Speed Audit", "Keyword Page Architecture", "JSON-LD Schema & Metadata", "301 Redirects & Sitemaps"],
        photo: PHOTOS.stackedBooks,
        href: "/services/website-design/seo/",
        ctaLabel: "Explore SEO Services",
      },
    ],
    galleryIntro:
      "Visual directions, storefront layouts, and responsive web systems crafted for conversion. Click any frame to inspect full-screen.",
    gallery: [
      {
        id: "web-1",
        title: "Flagship Editorial Architecture",
        category: "Business Sites",
        caption: "High-contrast positioning hierarchy built to earn trust in the first five seconds.",
        aspect: "wide",
        photo: PHOTOS.studioNotebook,
      },
      {
        id: "web-2",
        title: "D2C Storefront & PDP System",
        category: "E-commerce",
        caption: "Product-first layout with clean visual rhythm and mobile-first add-to-cart flow.",
        aspect: "wide",
        photo: PHOTOS.cosmeticBottle,
      },
      {
        id: "web-3",
        title: "Performance Gym Booking Flagship",
        category: "Business Sites",
        caption: "Instagram-to-trial mobile booking experience designed for boutique fitness brands.",
        aspect: "wide",
        photo: PHOTOS.fitnessGym,
      },
      {
        id: "web-4",
        title: "Interactive SaaS Launch Page",
        category: "Landing Pages",
        caption: "Dark-and-light adaptive product storytelling engineered in Next.js.",
        aspect: "wide",
        photo: PHOTOS.darkLightTunnel,
      },
      {
        id: "web-5",
        title: "Studio Editorial Content Hub",
        category: "CMS & Editorial",
        caption: "Structured typography and modular blocks built for effortless team publishing.",
        aspect: "wide",
        photo: PHOTOS.stackedBooks,
      },
      {
        id: "web-6",
        title: "Art-Directed Lifestyle Commerce",
        category: "E-commerce",
        caption: "Warm editorial staging paired with sub-second Core Web Vitals performance.",
        aspect: "wide",
        photo: PHOTOS.coffeePourWarm,
      },
    ],
    capabilities: [
      {
        index: "01",
        title: "Conversion Architecture & Sitemap",
        detail: "Every page starts with buyer psychology — mapping objections, proof placement, and clear next actions before pixels move.",
        microDeliverables: ["Page Sitemap & Flows", "Messaging Hierarchy", "Wireframe Blueprints", "CTA Placement Strategy"],
        studioEdge: "Strategy locked first — never a $49 template reskin with filler copy.",
      },
      {
        index: "02",
        title: "Bespoke Visual & Design System",
        detail: "Custom typography, Light/Dark token architecture, and responsive components built specifically for your brand’s caliber.",
        microDeliverables: ["Typography & Color Tokens", "Responsive Desktop + Mobile UI", "Interactive Hover States", "Reusable Component Kit"],
        studioEdge: "Zero generic AI layouts — every screen is art-directed to stand apart.",
      },
      {
        index: "03",
        title: "Production Full-Stack Build",
        detail: "Clean Next.js, React, or Shopify engineering with purposeful motion, accessible semantics, and easy CMS editing.",
        microDeliverables: ["Next.js / Shopify Codebase", "Framer Motion Polish", "CMS & Form Integrations", "Cross-Device QA"],
        studioEdge: "Design and engineering under one roof — zero Figma-to-dev handoff drift.",
      },
      {
        index: "04",
        title: "Technical SEO & Launch Readiness",
        detail: "Fast load times, structured metadata, canonicals, and clean redirects so your launch protects and grows organic reach.",
        microDeliverables: ["Core Web Vitals Tuning", "Metadata & OpenGraph", "Sitemap & Redirects", "Post-Launch Support"],
        studioEdge: "Engineered to rank and convert from day one — not patched months later.",
      },
    ],
    processIntro:
      "Four focused weeks from buyer audit to live production launch — direct senior execution at every checkpoint.",
    processSteps: [
      {
        step: "01",
        title: "Audit & Positioning",
        timeline: "Days 1–4",
        summary: "We audit your current site, funnel leaks, buyer objections, and competitors to lock a sharp conversion angle.",
        milestone: "Sitemap & messaging blueprint",
        photo: PHOTOS.studioNotebook,
      },
      {
        step: "02",
        title: "UX & Visual Direction",
        timeline: "Week 1–2",
        summary: "We craft wireframes, visual direction, and responsive high-contrast screens for desktop and mobile.",
        milestone: "Approved interactive prototype",
        photo: PHOTOS.stackedBooks,
      },
      {
        step: "03",
        title: "Full-Stack Build & Motion",
        timeline: "Weeks 2–4",
        summary: "We build clean production code, integrate CMS/commerce/forms, and refine micro-interactions.",
        milestone: "Staging build on live URL",
        photo: PHOTOS.sunlitLamp,
      },
      {
        step: "04",
        title: "QA, SEO & Launch",
        timeline: "Final Week",
        summary: "Cross-viewport QA, speed & SEO verification, domain cutover, and a clean team handover.",
        milestone: "Live high-converting site",
        photo: PHOTOS.darkLightTunnel,
      },
    ],
    engagementNote: "Available as a focused 3–6 week launch sprint or an ongoing conversion optimization partnership.",
  },

  "product-design": {
    slug: "product-design",
    galleryLayout: "product",
    heroPhoto: PHOTOS.darkLightTunnel,
    heroCaption: "Clarity-first SaaS interfaces, mobile apps & scalable design systems",
    heroBadge: "Figma · Design Tokens · React UI",
    frictionLine: "15-minute call directly with Ansh — bring your current app, PRD, or prototype.",
    stackTags: ["Figma Systems", "Design Tokens", "Web & SaaS UI", "iOS & Android", "Interactive Prototypes", "React Frontend"],
    subcategoriesIntro:
      "From zero-to-one MVP interfaces to mature SaaS redesigns and multi-platform design systems, we turn complex workflows into calm, intuitive products.",
    subcategories: [
      {
        index: "01",
        title: "SaaS & Web App Interfaces",
        summary:
          "Data-dense dashboards, operational workflows, and multi-role tools designed for speed, legibility, and zero cognitive clutter.",
        microDeliverables: ["Information Architecture", "Dashboard & Table UX", "Empty & Error States", "Responsive Web App UI"],
        photo: PHOTOS.darkLightTunnel,
        href: "/services/product-design/saas-web-apps/",
        ctaLabel: "Explore SaaS UI",
      },
      {
        index: "02",
        title: "Mobile App Design",
        summary:
          "Thumb-friendly consumer and wellness apps with tactile micro-interactions, clear habit loops, and effortless navigation.",
        microDeliverables: ["Native Navigation Patterns", "Gesture & Motion Specs", "App Store Preview Screens", "Dark + Light Modes"],
        photo: PHOTOS.sunlitLamp,
        href: "/services/product-design/mobile-apps/",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        index: "03",
        title: "Design Systems & Tokens",
        summary:
          "Three-layer token architectures and documented Figma + code component libraries so your engineering team ships twice as fast.",
        microDeliverables: ["Primitive → Component Tokens", "Accessible Component States", "Figma Auto-Layout Kit", "Dev Handoff Specs"],
        photo: PHOTOS.scatteredCard,
        href: "/services/product-design/design-systems/",
        ctaLabel: "Explore Design Systems",
      },
      {
        index: "04",
        title: "Onboarding & UX Audits",
        summary:
          "Fixing the critical first 3 minutes so new signups experience your product’s core value instead of dropping off.",
        microDeliverables: ["Drop-off UX Audit", "Guided Setup Flows", "Interactive Clickable Prototype", "Usability Validation"],
        photo: PHOTOS.studioNotebook,
        href: "/services/product-design/ux-audits/",
        ctaLabel: "Explore UX Audits",
      },
    ],
    galleryIntro:
      "Product interfaces, component architectures, and interactive screen explorations. Click any frame to inspect full-screen.",
    gallery: [
      {
        id: "prod-1",
        title: "Operational SaaS Command Workspace",
        category: "SaaS & Web Apps",
        caption: "High-clarity workflow hierarchy designed for daily power users.",
        aspect: "wide",
        photo: PHOTOS.darkLightTunnel,
      },
      {
        id: "prod-2",
        title: "Tokenized Design System Architecture",
        category: "Design Systems",
        caption: "Strict spacing, color, and state tokens syncing Figma directly to frontend code.",
        aspect: "wide",
        photo: PHOTOS.scatteredCard,
      },
      {
        id: "prod-3",
        title: "Wellness & Habit Mobile Experience",
        category: "Mobile Apps",
        caption: "Calm, focused daily tracking flows engineered to boost week-4 retention.",
        aspect: "wide",
        photo: PHOTOS.sunlitLamp,
      },
      {
        id: "prod-4",
        title: "Zero-Friction Onboarding Flow",
        category: "Onboarding UX",
        caption: "Streamlined progressive disclosure that guides signups straight to first value.",
        aspect: "wide",
        photo: PHOTOS.studioNotebook,
      },
      {
        id: "prod-5",
        title: "Editorial Component Documentation",
        category: "Design Systems",
        caption: "Clear usage specs and accessible states built for fast-moving engineering squads.",
        aspect: "wide",
        photo: PHOTOS.stackedBooks,
      },
      {
        id: "prod-6",
        title: "Dark-First Analytics & Controls",
        category: "SaaS & Web Apps",
        caption: "Precision visual hierarchy balancing dense metrics with calm breathing room.",
        aspect: "wide",
        photo: PHOTOS.paperEdgesDark,
      },
    ],
    capabilities: [
      {
        index: "01",
        title: "Product UX Audit & Flow Architecture",
        detail: "We map every critical user journey, expose activation friction, and simplify convoluted screens into clear mental models.",
        microDeliverables: ["User Journey Maps", "Friction & Drop-off Audit", "Core Task Wireframes", "Edge-Case Coverage"],
        studioEdge: "Product thinking rooted in retention metrics — not Dribbble decoration.",
      },
      {
        index: "02",
        title: "High-Craft Interface Design",
        detail: "Clean, modern web and mobile UI with sharp typographic hierarchy, calm density, and full Light/Dark mode support.",
        microDeliverables: ["Core Feature Screens", "Empty, Loading & Error States", "Responsive Breakpoints", "Micro-Interaction Direction"],
        studioEdge: "Interfaces that feel effortless on first click and fast on the thousandth.",
      },
      {
        index: "03",
        title: "Scalable Design System & Tokens",
        detail: "Component libraries built with variables, strict states, and naming parity so designers and engineers speak one language.",
        microDeliverables: ["3-Layer Token Spec", "Component Variants & States", "Figma Auto-Layout Library", "Documentation & Rules"],
        studioEdge: "Built to scale across your next 20 features without UI debt piling up.",
      },
      {
        index: "04",
        title: "Interactive Prototypes & Dev Handover",
        detail: "Clickable prototypes for user testing and investor demos, paired with crisp specs or production React components.",
        microDeliverables: ["Testable Figma Prototypes", "Motion & Easing Specs", "Optional React / Next.js UI", "Engineer Walkthroughs"],
        studioEdge: "Engineers get build-ready specs — zero guesswork or broken layouts.",
      },
    ],
    processIntro:
      "Four structured phases taking you from messy requirements or legacy screens to an engineered, scalable product UI.",
    processSteps: [
      {
        step: "01",
        title: "Product Audit & Flows",
        timeline: "Week 1",
        summary: "Deep dive into your product goals, user friction points, and core task architecture.",
        milestone: "Flow maps & UX blueprint",
        photo: PHOTOS.studioNotebook,
      },
      {
        step: "02",
        title: "Wireframes & System Core",
        timeline: "Weeks 1–2",
        summary: "Lock layout patterns, navigation hierarchy, and foundational design tokens.",
        milestone: "Clickable wireframe flows",
        photo: PHOTOS.scatteredCard,
      },
      {
        step: "03",
        title: "UI Craft & Prototyping",
        timeline: "Weeks 2–4",
        summary: "Design production screens, edge states, micro-interactions, and full component variants.",
        milestone: "Complete Figma design system",
        photo: PHOTOS.darkLightTunnel,
      },
      {
        step: "04",
        title: "Dev Handover & QA",
        timeline: "Final Week",
        summary: "Annotated specs, optional React component build, and live UI QA alongside your engineers.",
        milestone: "Build-ready product system",
        photo: PHOTOS.sunlitLamp,
      },
    ],
    engagementNote: "Engage us for a 3–6 week product sprint or embed us as your ongoing product design partner.",
  },

  "brand-identity": {
    slug: "brand-identity",
    galleryLayout: "brand",
    heroPhoto: PHOTOS.paperEdgesDark,
    heroCaption: "Unmistakable visual worlds built to outlast category noise",
    heroBadge: "Identity · Typography · Packaging · Guidelines",
    frictionLine: "15-minute call directly with Ansh — align on positioning before touching a logo.",
    stackTags: ["Brand Strategy", "Logo Systems", "Typography Direction", "Color Architecture", "Packaging", "Brand Guidelines"],
    subcategoriesIntro:
      "A logo alone does not build authority. We design complete, cohesive visual worlds so your website, product, packaging, and decks feel unmistakably like one company.",
    subcategories: [
      {
        index: "01",
        title: "Visual Identity & Logo Systems",
        summary:
          "Distinct, geometric wordmarks and brand symbols engineered to stay razor-sharp from 16px app favicons to physical signage.",
        microDeliverables: ["Primary Wordmark", "Brand Icon / Monogram", "Typography & Color Rules", "Practical Brand Book"],
        photo: PHOTOS.paperEdgesDark,
        href: "/services/brand-identity/visual-identity/",
        ctaLabel: "Explore Visual Identity",
      },
      {
        index: "02",
        title: "Posters, Banners & Graphic Design",
        summary:
          "Print-ready posters, outdoor banners, standees, brochures, pitch decks, and promotional campaign graphics crafted for instant visual impact.",
        microDeliverables: ["Posters & Event Banners", "Print Collateral & Flyers", "Investor Pitch Decks", "Campaign Ad Graphics"],
        photo: PHOTOS.scatteredCard,
        href: "/services/brand-identity/graphic-design/",
        ctaLabel: "Explore Graphic Design",
      },
      {
        index: "03",
        title: "LinkedIn & Social Copywriting",
        summary:
          "Founder-voice LinkedIn thought leadership, carousel scripts, and social media copywriting written to build authority and drive inbound leads.",
        microDeliverables: ["LinkedIn Authority Posts", "Social & Carousel Copy", "Brand Voice Playbook", "Scroll-Stopping Hooks"],
        photo: PHOTOS.studioNotebook,
        href: "/services/brand-identity/content-copywriting/",
        ctaLabel: "Explore Copywriting",
      },
      {
        index: "04",
        title: "Packaging & Brand Collateral",
        summary:
          "Tactile unboxing, label hierarchy, and print-ready packaging dielines for D2C and product brands that earn shelf presence and social shares.",
        microDeliverables: ["Primary Packaging Layout", "Print-Ready Dielines", "Unboxing Inserts", "Material & Finish Specs"],
        photo: PHOTOS.cosmeticBottle,
        href: "/services/brand-identity/packaging-collateral/",
        ctaLabel: "Explore Packaging",
      },
    ],
    galleryIntro:
      "Material studies, packaging directions, and typographic brand worlds. Click any piece to inspect full-screen.",
    gallery: [
      {
        id: "brand-1",
        title: "Sculptural Monolith Identity",
        category: "Logo & Marks",
        caption: "High-contrast architectural form language built for modern category leaders.",
        aspect: "portrait",
        photo: PHOTOS.paperEdgesDark,
      },
      {
        id: "brand-2",
        title: "Botanical D2C Packaging Direction",
        category: "Packaging",
        caption: "Tactile amber glass, restrained typography, and warm editorial light.",
        aspect: "square",
        photo: PHOTOS.cosmeticBottle,
      },
      {
        id: "brand-3",
        title: "Material & Paper System Study",
        category: "Typography & Color",
        caption: "Layered neutral surfaces paired with disciplined structural shadow lines.",
        aspect: "portrait",
        photo: PHOTOS.scatteredCard,
      },
      {
        id: "brand-4",
        title: "Editorial Brand Guidelines Book",
        category: "Guidelines",
        caption: "Print and digital brand system built for zero-drift team execution.",
        aspect: "wide",
        photo: PHOTOS.stackedBooks,
      },
      {
        id: "brand-5",
        title: "Architectural Studio Spatial Mood",
        category: "Typography & Color",
        caption: "Quiet luxury lighting and palette harmony translating across web and space.",
        aspect: "portrait",
        photo: PHOTOS.sunlitLamp,
      },
      {
        id: "brand-6",
        title: "Artisanal Roastery Collateral",
        category: "Packaging",
        caption: "Warm sensory brand world bridging physical hospitality and online commerce.",
        aspect: "wide",
        photo: PHOTOS.coffeePourWarm,
      },
    ],
    capabilities: [
      {
        index: "01",
        title: "Positioning & Visual Strategy",
        detail: "We audit your category clichés and lock the visual territory that separates you from five lookalike competitors.",
        microDeliverables: ["Competitive Visual Audit", "Brand Attributes & Voice", "Art Direction Moodboards", "Territory Alignment"],
        studioEdge: "Positioning-led — we never hand you 10 random logo doodles.",
      },
      {
        index: "02",
        title: "Core Identity & Mark System",
        detail: "Timeless wordmarks, icons, typography scales, and color systems engineered for both digital screens and physical print.",
        microDeliverables: ["Primary & Secondary Marks", "Typography Hierarchy", "Light & Dark Color System", "Pattern / Grid Motifs"],
        studioEdge: "Built to work natively inside websites, apps, and physical packaging.",
      },
      {
        index: "03",
        title: "Real-World Touchpoints & Mockups",
        detail: "We stress-test the identity across realistic web headers, mobile apps, packaging, and social templates before final sign-off.",
        microDeliverables: ["Web & App Application", "Packaging / Merch Mockups", "Social & Deck Templates", "Photography Direction"],
        studioEdge: "You see the brand alive in the real world — not flat on a white slide.",
      },
      {
        index: "04",
        title: "Living Brand Book & Master Assets",
        detail: "Organized SVG/PNG/print files plus a crisp digital brand guide your whole team and future hires can follow effortlessly.",
        microDeliverables: ["Master Vector Asset Kit", "Digital Brand Guidelines", "Design Token Export", "Team Usage Walkthrough"],
        studioEdge: "One cohesive system so your site, product, and decks finally feel like one company.",
      },
    ],
    processIntro:
      "Four focused weeks from category audit to a complete, battle-tested identity system ready for web, product, and print.",
    processSteps: [
      {
        step: "01",
        title: "Category Audit & Direction",
        timeline: "Days 1–4",
        summary: "Map competitor visual clichés and align on the exact mood, tone, and territory your brand should own.",
        milestone: "Approved visual territory",
        photo: PHOTOS.stackedBooks,
      },
      {
        step: "02",
        title: "Identity Concepting",
        timeline: "Weeks 1–2",
        summary: "Explore focused, high-conviction identity routes shown in real digital and physical contexts.",
        milestone: "Selected brand direction",
        photo: PHOTOS.paperEdgesDark,
      },
      {
        step: "03",
        title: "System Expansion",
        timeline: "Weeks 2–3",
        summary: "Build out typography scales, color tokens, packaging, social templates, and motion cues.",
        milestone: "Complete visual world",
        photo: PHOTOS.scatteredCard,
      },
      {
        step: "04",
        title: "Guidelines & Asset Pack",
        timeline: "Week 4",
        summary: "Deliver organized master files, digital guidelines, and token specs ready for immediate rollout.",
        milestone: "Brand book & master kit",
        photo: PHOTOS.cosmeticBottle,
      },
    ],
    engagementNote: "Most founders pair Brand Identity with Website Design & Build for a unified launch.",
  },

  "content-social": {
    slug: "content-social",
    galleryLayout: "content",
    heroPhoto: PHOTOS.coffeePourWarm,
    heroCaption: "Studio-grade AI product visuals, editorial campaigns & social systems",
    heroBadge: "Art Direction · AI Staging · Social Kits",
    frictionLine: "15-minute call directly with Ansh — bring your products or current feed.",
    stackTags: ["AI Product Staging", "Editorial Stills", "Social Design Systems", "Carousel Templates", "Launch Campaigns", "Color Grading"],
    subcategoriesIntro:
      "Traditional shoots take six weeks and five figures — while generic AI visuals look synthetic. We combine human art direction with practical AI workflows to ship campaign-ready visuals at startup speed.",
    subcategories: [
      {
        index: "01",
        title: "Social Media Management",
        summary:
          "End-to-end monthly content strategy, cohesive feed architecture, carousels, and consistent publishing that keeps your brand sharp every week.",
        microDeliverables: ["Content Strategy & Calendar", "Carousels & Feed Visuals", "Captions & Hooks", "Consistent Publishing"],
        photo: PHOTOS.sunlitLamp,
        href: "/services/content-social/social-media-management/",
        ctaLabel: "Explore Social Management",
      },
      {
        index: "02",
        title: "Faceless YouTube & Content Channels",
        summary:
          "High-retention faceless YouTube and short-form channels combining sharp scripting, art-directed AI visuals, motion graphics, and click-worthy thumbnails.",
        microDeliverables: ["Channel Aesthetic & Thumbnails", "Retention Scripting", "AI Visuals & Sound Design", "YouTube & Shorts Cuts"],
        photo: PHOTOS.darkLightTunnel,
        href: "/services/content-social/faceless-channels/",
        ctaLabel: "Explore Faceless Channels",
      },
      {
        index: "03",
        title: "UGC & Brand Advertisements",
        summary:
          "Performance-driven UGC-style ads and art-directed brand commercials engineered with multiple hook variations to lower CPA and scale winners.",
        microDeliverables: ["Conversion Ad Scripts", "UGC & Commercial Creatives", "Multi-Hook A/B Variants", "9:16, 4:5 & 1:1 Exports"],
        photo: PHOTOS.cosmeticBottle,
        href: "/services/content-social/ugc-brand-ads/",
        ctaLabel: "Explore UGC & Brand Ads",
      },
      {
        index: "04",
        title: "Advanced Motion Graphic Talking Head",
        summary:
          "Turn raw founder or consultant talking-head clips into broadcast-grade videos with custom After Effects motion graphics, kinetic typography, and sound design.",
        microDeliverables: ["Narrative Retention Cut", "Custom Motion Callouts", "Kinetic Typography", "Cinema Grade & Audio Mix"],
        photo: PHOTOS.coffeePourWarm,
        href: "/services/content-social/motion-talking-head/",
        ctaLabel: "Explore Motion Talking Head",
      },
    ],
    galleryIntro:
      "Art-directed product stills, campaign scenes, and editorial visual systems. Click any frame to inspect full-screen.",
    gallery: [
      {
        id: "cont-1",
        title: "Warm Studio Pour-Over Campaign",
        category: "AI Product Shoots",
        caption: "Controlled low-key lighting and tactile reflections crafted for hero banners.",
        aspect: "wide",
        photo: PHOTOS.coffeePourWarm,
      },
      {
        id: "cont-2",
        title: "Botanical Skincare Hero Still",
        category: "AI Product Shoots",
        caption: "Editorial D2C product staging ready for PDPs, paid ads, and launch decks.",
        aspect: "square",
        photo: PHOTOS.cosmeticBottle,
      },
      {
        id: "cont-3",
        title: "Architectural Minimalist Reel Cover",
        category: "Social Systems",
        caption: "Clean 4:5 vertical framing designed for high-retention Instagram feeds.",
        aspect: "portrait",
        photo: PHOTOS.sunlitLamp,
      },
      {
        id: "cont-4",
        title: "Performance Athletics Campaign Frame",
        category: "Launch Kits",
        caption: "High-energy editorial direction bridging gym atmosphere and online conversion.",
        aspect: "wide",
        photo: PHOTOS.fitnessGym,
      },
      {
        id: "cont-5",
        title: "Editorial Carousel & Print Rhythm",
        category: "Social Systems",
        caption: "Structured typographic storytelling that turns passive scrollers into leads.",
        aspect: "square",
        photo: PHOTOS.stackedBooks,
      },
      {
        id: "cont-6",
        title: "Sculptural Texture Brand Backdrop",
        category: "Art Direction",
        caption: "Bespoke dark-mode visual textures for launch announcements and web sections.",
        aspect: "portrait",
        photo: PHOTOS.paperEdgesDark,
      },
    ],
    capabilities: [
      {
        index: "01",
        title: "Art Direction & Visual Worldbuilding",
        detail: "Every visual batch starts with lighting references, material moodboards, and strict brand consistency — never random prompts.",
        microDeliverables: ["Lighting & Material Direction", "Composition Storyboards", "Color Grade Palette", "Brand Consistency Rules"],
        studioEdge: "Human creative direction first — AI is the camera, never the art director.",
      },
      {
        index: "02",
        title: "Studio-Grade AI Product Visuals",
        detail: "Photorealistic hero stills, texture close-ups, and lifestyle scenes for new SKUs without six-week studio logistics.",
        microDeliverables: ["Multi-Angle Product Stills", "Lifestyle & Context Scenes", "High-Res Retouching", "Print + Web Exports"],
        studioEdge: "Looks like a real studio shoot — zero uncanny plastic AI artifacts.",
      },
      {
        index: "03",
        title: "Social & Carousel Design Systems",
        detail: "Modular Figma templates and visual frameworks so your weekly social output looks sharp and drives directly to your offer.",
        microDeliverables: ["Carousel & Post Frameworks", "Reel Cover System", "LinkedIn Thought-Lead Cards", "CTA & Funnel Tie-ins"],
        studioEdge: "Turns disconnected weekly posting into a recognizable brand engine.",
      },
      {
        index: "04",
        title: "Multi-Channel Launch Kits",
        detail: "Every asset delivered cropped, graded, and optimized across web heroes, PDPs, paid ads, email, and social channels.",
        microDeliverables: ["16:9 · 4:5 · 1:1 · 9:16 Crops", "WebP & Retina Exports", "Ad Creative Variants", "Organized Asset Library"],
        studioEdge: "One cohesive campaign suite shipped in days instead of quarters.",
      },
    ],
    processIntro:
      "Four fast, art-directed steps taking your product or brand from raw inputs to a complete library of campaign-ready visuals.",
    processSteps: [
      {
        step: "01",
        title: "Brief & Visual Direction",
        timeline: "Days 1–2",
        summary: "Align on your offer, target channels, lighting references, and exact aesthetic standards.",
        milestone: "Art direction & shot list",
        photo: PHOTOS.stackedBooks,
      },
      {
        step: "02",
        title: "Look Development",
        timeline: "Days 3–5",
        summary: "Produce initial hero look tests and template layouts to lock texture, realism, and brand fit.",
        milestone: "Approved hero visual look",
        photo: PHOTOS.coffeePourWarm,
      },
      {
        step: "03",
        title: "Full Production & Retouching",
        timeline: "Week 2",
        summary: "Generate, composite, retouch, and color-grade the full suite of stills, scenes, and social templates.",
        milestone: "Graded visual suite",
        photo: PHOTOS.cosmeticBottle,
      },
      {
        step: "04",
        title: "Multi-Ratio Delivery",
        timeline: "Week 2–3",
        summary: "Export every asset across web, ad, and social ratios plus editable Figma kits for your team.",
        milestone: "Launch-ready asset library",
        photo: PHOTOS.sunlitLamp,
      },
    ],
    engagementNote: "Available as a focused 2–3 week campaign sprint or a monthly creative production retainer.",
  },
};
