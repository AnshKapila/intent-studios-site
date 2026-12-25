import type { ServiceSlug } from "./services";
import type { FaqItem } from "./site";
import { PHOTOS, PROJECT_PHOTOS, type LocalPhotoAsset } from "./media";

export interface SubServicePageData {
  parentSlug: ServiceSlug;
  parentName: string;
  slug: string;
  href: string;
  name: string;
  seoTitle: string;
  shortTag: string;
  stage: "Launch" | "Later";
  h1: string;
  intro: string;
  whoItIsFor: string;
  notAFit: string;
  proofLabel?: string;
  timeline: string;
  photo: LocalPhotoAsset;
  highlights: { title: string; detail: string }[];
  deliverables: string[];
  extraSection?: {
    eyebrow: string;
    heading: string;
    items: { title: string; detail: string }[];
  };
  steps: { step: string; title: string; detail: string }[];
  faqs: FaqItem[];
}

export const SUB_SERVICES: SubServicePageData[] = [
  // =========================================================================
  // 1. WEBSITE DESIGN — 8 SUB-SERVICES
  // =========================================================================
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "ecommerce-website-design",
    href: "/services/website-design/ecommerce-website-design/",
    name: "E-commerce Website Design",
    seoTitle: "E-commerce Website Design for D2C Brands in India",
    shortTag: "Website Design · D2C",
    stage: "Launch",
    h1: "E-commerce website design built for D2C brands and mobile checkout.",
    intro:
      "For online stores and D2C brands moving off Instagram-only sales or a dated storefront. We design product pages, catalog structure, and mobile-first checkout flows engineered to convert.",
    whoItIsFor:
      "Indian and global D2C brands moving off DM-only Instagram sales or sluggish generic themes.",
    notAFit:
      "Paid ads management, performance marketing retainers, or low-budget template reskins.",
    proofLabel: "Proof: Eqologiq (Headless Next.js + WooCommerce D2C storefront)",
    timeline: "4–6 weeks",
    photo: PROJECT_PHOTOS["kora-botanicals"],
    highlights: [
      {
        title: "Product page hierarchy built to convert",
        detail: "Clear imagery, ingredient or sizing clarity, shipping expectations, and trust signals placed right beside the buy action.",
      },
      {
        title: "Catalog structure & effortless discovery",
        detail: "Clean collection architecture, thumb-friendly mobile filters, and fast browsing across large or small SKU sets.",
      },
      {
        title: "Mobile-first checkout & speed",
        detail: "Over 80% of Indian D2C traffic buys on mobile — we engineer sub-second loads and frictionless cart drawers on Shopify or Next.js.",
      },
    ],
    deliverables: [
      "Storefront UX & Collection Architecture",
      "High-Converting Product Detail Pages (PDP)",
      "Mobile-First Cart & Checkout Flow",
      "Shopify / Headless Next.js Build & Technical SEO",
    ],
    steps: [
      { step: "01", title: "Catalog & Drop-Off Audit", detail: "Map SKU structure, buyer objections, and mobile checkout leaks." },
      { step: "02", title: "Storefront Design", detail: "Design homepage, collections, PDP, and cart drawer in Figma." },
      { step: "03", title: "Build & Launch QA", detail: "Develop on Shopify or headless Next.js with speed and SEO QA." },
    ],
    faqs: [
      {
        question: "Do you build D2C stores on Shopify or headless Next.js?",
        answer:
          "Both. Most D2C brands get the best operational leverage from a bespoke Shopify storefront; we recommend headless Next.js + Shopify or WooCommerce (like Eqologiq) when speed and custom merchandising justify it.",
      },
      {
        question: "Do you also run Meta or Google ads for the store?",
        answer:
          "No. We design and build high-converting storefronts so your paid and organic traffic converts better — we do not run paid advertising or media buying.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "business-website-design",
    href: "/services/website-design/business-website-design/",
    name: "Business Website Design",
    seoTitle: "Business Website Design Studio in India",
    shortTag: "Website Design",
    stage: "Launch",
    h1: "Business website design that turns warm visitors into qualified enquiries.",
    intro:
      "For service businesses that win clients offline through reputation but lose warm prospects online to outdated sites. Clear page structure, service depth, trust signals, and frictionless enquiry flows.",
    whoItIsFor:
      "Growing agencies, studios, clinics, advisory firms, and B2B service businesses.",
    notAFit:
      "Lead generation campaigns, cold outreach, or paid ad management.",
    timeline: "3–5 weeks",
    photo: PHOTOS.studioNotebook,
    highlights: [
      {
        title: "Clear positioning in five seconds",
        detail: "Visitors immediately see what you do, who you serve, and why your team is the credible choice.",
      },
      {
        title: "Structured service & proof architecture",
        detail: "Dedicated service pages, real case studies, and buyer-word FAQs that pre-qualify leads before they call.",
      },
      {
        title: "Frictionless enquiry & booking flow",
        detail: "Short qualification forms paired cleanly with WhatsApp or calendar scheduling.",
      },
    ],
    deliverables: [
      "Sitemap & Positioning Architecture",
      "Custom Homepage, Services, Work & About Templates",
      "Trust Signals & Enquiry / Booking Integration",
      "Responsive Build & Technical SEO Foundations",
    ],
    steps: [
      { step: "01", title: "Positioning & Sitemap", detail: "Clarify offers, buyer objections, and page hierarchy." },
      { step: "02", title: "Visual System & Pages", detail: "Design reusable templates in Figma aligned to your brand." },
      { step: "03", title: "Development & Launch", detail: "Ship fast, accessible code with clean SEO metadata." },
    ],
    faqs: [
      {
        question: "How many pages does a business website typically include?",
        answer:
          "Most service businesses launch with 5 to 12 focused pages covering Home, Services, Case Studies, About, and Contact — built on reusable templates so you can expand cleanly.",
      },
      {
        question: "Will our team be able to update text and add case studies later?",
        answer:
          "Yes. We structure clean data layers or CMS collections and provide a concise handover walkthrough.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "consultant-website-design",
    href: "/services/website-design/consultant-website-design/",
    name: "Consultant Website Design",
    seoTitle: "Consultant & Coach Website Design in India",
    shortTag: "Website Design · Authority",
    stage: "Launch",
    h1: "Consultant website design built to carry authority and book discovery calls.",
    intro:
      "For independent consultants, executive advisors, and coaches whose website has to establish immediate seniority, clarify what you advise on, and convert visitors into booked calls.",
    whoItIsFor:
      "Management consultants, AI/tech advisors, executive coaches, and independent experts.",
    notAFit:
      "Personal branding ad funnels or done-for-you outbound lead generation.",
    proofLabel: "Proof: The Forward Org (AI Strategy & Leadership Advisory)",
    timeline: "2–4 weeks",
    photo: PROJECT_PHOTOS["northline-advisory"],
    highlights: [
      {
        title: "Authority-first positioning",
        detail: "Frame your credentials, advisory scope, and past enterprise impact without reading like a dry resume.",
      },
      {
        title: "Clear About & credentials narrative",
        detail: "Human, grounded storytelling that builds executive trust before the first call.",
      },
      {
        title: "Qualified call-booking flow",
        detail: "Filter out low-fit enquiries and route serious prospects straight to your calendar.",
      },
    ],
    deliverables: [
      "Consultant Positioning & Messaging Hierarchy",
      "About, Credentials & Speaking / Advisory Pages",
      "Automated Qualification & Calendar Booking Flow",
      "Fast Responsive Build & Personal Brand SEO",
    ],
    steps: [
      { step: "01", title: "Positioning Interview", detail: "Extract your core advisory thesis, credentials, and ideal client." },
      { step: "02", title: "Editorial Design", detail: "Design a calm, senior-feeling web presence in Figma." },
      { step: "03", title: "Build & Booking Setup", detail: "Connect forms, calendar routing, and launch cleanly." },
    ],
    faqs: [
      {
        question: "Can you replace my outdated Wix or Squarespace site without losing my domain?",
        answer:
          "Yes — just as we did for The Forward Org, we migrate your domain cleanly with zero downtime and preserve working URLs.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "ngo-website-design",
    href: "/services/website-design/ngo-website-design/",
    name: "NGO & Nonprofit Website Design",
    seoTitle: "NGO & Nonprofit Website Design in India",
    shortTag: "Website Design · Nonprofit",
    stage: "Launch",
    h1: "NGO & nonprofit website design built for donor trust and impact storytelling.",
    intro:
      "For NGOs, foundations, and social initiatives that need transparent impact storytelling, instant institutional credibility, and clear donation or volunteer pathways.",
    whoItIsFor:
      "Registered NGOs, community initiatives, educational trusts, and social-impact organizations.",
    notAFit:
      "Fundraising ad campaigns or grant-writing services.",
    proofLabel: "Proof: The Roadsides (Community & Initiative Showcase)",
    timeline: "3–5 weeks",
    photo: PHOTOS.stackedBooks,
    highlights: [
      {
        title: "Transparent donor trust signals",
        detail: "Present programs, annual impact figures, governance, and partner credentials clearly.",
      },
      {
        title: "Human impact storytelling",
        detail: "Editorial layouts that put real field photography and community stories front and center.",
      },
      {
        title: "Frictionless donate & volunteer flows",
        detail: "Clear Razorpay / Stripe donation paths and structured volunteer sign-up forms.",
      },
    ],
    deliverables: [
      "Program & Impact Storytelling Architecture",
      "Donation & Volunteer Action Flows",
      "Accessible, Mobile-First Responsive Design",
      "Easy Content Updates for Field Stories & Reports",
    ],
    steps: [
      { step: "01", title: "Mission & Audience Mapping", detail: "Structure paths for donors, corporate partners, and volunteers." },
      { step: "02", title: "Editorial Visual Design", detail: "Design warm, trustworthy pages centered on real photography." },
      { step: "03", title: "Build & Payment Links", detail: "Wire donation gateways, forms, and accessibility checks." },
    ],
    faqs: [
      {
        question: "Can you integrate Indian payment gateways like Razorpay for donations?",
        answer:
          "Yes. We integrate Razorpay, Stripe, or your existing donation portal cleanly into the site’s primary call-to-action flows.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "catalog-b2b-website-design",
    href: "/services/website-design/catalog-b2b-website-design/",
    name: "Catalog & B2B Product Websites",
    seoTitle: "B2B Product Catalog Website Design in India",
    shortTag: "Website Design · B2B Catalog",
    stage: "Launch",
    h1: "B2B product catalog websites built for quote requests and bulk enquiries.",
    intro:
      "For manufacturers, stone & material exporters, traders, and B2B suppliers who sell through structured enquiries rather than cart checkout. Clean SKU hierarchy, technical specs, and fast quote flows.",
    whoItIsFor:
      "Manufacturers, exporters, industrial suppliers, building-material brands, and B2B traders.",
    notAFit:
      "Complex ERP software development or paid B2B ad campaigns.",
    proofLabel: "Proof: SMI Stone (B2B Catalog, Brand & Brochure System)",
    timeline: "4–6 weeks",
    photo: PROJECT_PHOTOS["meridian-gear"],
    highlights: [
      {
        title: "Clean category & SKU architecture",
        detail: "Organize dozens or hundreds of materials, grades, and finishes so procurement teams find specs fast.",
      },
      {
        title: "Specification-first product pages",
        detail: "High-res texture/product imagery paired with dimensions, MOQ, finish options, and downloadable spec sheets.",
      },
      {
        title: "Quote & WhatsApp enquiry flows",
        detail: "Pre-fill the selected product or SKU directly into the quote form or WhatsApp message.",
      },
    ],
    deliverables: [
      "B2B Catalog & Filter Architecture",
      "Product Specification & Downloadable Datasheet Templates",
      "Product-Aware Quote Request & WhatsApp Flows",
      "Technical SEO for B2B Product Search Terms",
    ],
    steps: [
      { step: "01", title: "Catalog Taxonomy", detail: "Group product lines, attributes, and buyer filters cleanly." },
      { step: "02", title: "Product & Quote UX", detail: "Design scannable category grids, spec views, and RFQ forms." },
      { step: "03", title: "Build & Catalog Load", detail: "Ship fast, SEO-indexed catalog pages your team can expand." },
    ],
    faqs: [
      {
        question: "How is a B2B catalog website different from an e-commerce store?",
        answer:
          "Instead of Add-to-Cart and checkout, every product page is built around technical specifications, bulk MOQs, downloadable brochures, and instant Request-a-Quote or WhatsApp enquiries.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "local-business-website-design",
    href: "/services/website-design/local-business-website-design/",
    name: "Local Business Website Design",
    seoTitle: "Local Business Website Design in India (Gyms, Clinics, Cafes)",
    shortTag: "Website Design · Local",
    stage: "Launch",
    h1: "Local business website design for gyms, clinics, and cafes.",
    intro:
      "For physical businesses whose real-world experience outpaces their online presence. Turn Google Maps searches and Instagram profile clicks into walk-ins, trial bookings, and table or appointment requests.",
    whoItIsFor:
      "Gyms & fitness studios, dental/wellness clinics, specialty cafes, salons, and local hospitality brands.",
    notAFit:
      "Local Google Ads management or social media ad buying.",
    proofLabel: "Proof: FitYard Gym (Website Design, AI Imagery & Local SEO)",
    timeline: "2–4 weeks",
    photo: PROJECT_PHOTOS["ironform-athletics"],
    highlights: [
      {
        title: "Mobile-first local discovery",
        detail: "Location, hours, directions, WhatsApp, and booking accessible in one tap on mobile.",
      },
      {
        title: "Real atmosphere, zero template feel",
        detail: "Present your space, team, and menu/programs with clean photography and crisp typography.",
      },
      {
        title: "Local SEO schema baked in",
        detail: "Structured LocalBusiness schema, fast loads, and clean city/neighbourhood metadata.",
      },
    ],
    deliverables: [
      "Mobile-First Local Flagship Website",
      "Google Maps, WhatsApp & Trial/Appointment Booking",
      "LocalBusiness Structured SEO Schema",
      "Fast Static Hosting & Handover",
    ],
    extraSection: {
      eyebrow: "Local categories we build for",
      heading: "Tailored to how your local customers decide.",
      items: [
        {
          title: "Gyms & Fitness Studios",
          detail: "Programs, coaching credentials, facility showcase, and one-tap trial pass booking (Proof: FitYard).",
        },
        {
          title: "Clinics & Wellness Practices",
          detail: "Doctor/specialist profiles, treatment clarity, patient trust signals, and clean appointment booking.",
        },
        {
          title: "Cafes, Bakeries & Hospitality",
          detail: "Atmosphere-led photography, clean mobile menus, hours, directions, and event or catering enquiries.",
        },
      ],
    },
    steps: [
      { step: "01", title: "Local Offer & Photos", detail: "Audit your Google profile, real photos, and main customer action." },
      { step: "02", title: "Design & Mobile Flow", detail: "Design a sharp, thumb-friendly site built around bookings/visits." },
      { step: "03", title: "Launch & Local SEO", detail: "Publish with clean LocalBusiness schema and instant WhatsApp routing." },
    ],
    faqs: [
      {
        question: "Do we need a big multi-page website for a local gym, clinic, or cafe?",
        answer:
          "Usually no. A fast, sharply structured 3 to 6 page site with clear photos, pricing/programs, and one-tap WhatsApp or booking outperforms bloated sites every time.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "landing-page-design",
    href: "/services/website-design/landing-page-design/",
    name: "Landing Page Design",
    seoTitle: "Conversion Landing Page Design Studio in India",
    shortTag: "Website Design · CRO",
    stage: "Launch",
    h1: "Single-goal landing page design built to convert campaign traffic.",
    intro:
      "For the dedicated pages your ads, launches, and social campaigns send people to. Engineered around one clear conversion goal — not trying to explain your entire company.",
    whoItIsFor:
      "Brands running product launches, paid ad campaigns, or lead magnets that need a focused conversion page.",
    notAFit:
      "Running your Meta/Google ad accounts or media buying (we design & build the page itself).",
    timeline: "1–2 weeks",
    photo: PHOTOS.darkLightTunnel,
    highlights: [
      {
        title: "One page, one clear action",
        detail: "Zero navigation leaks — every section builds proof and answers doubts toward a single CTA.",
      },
      {
        title: "Message-matched above the fold",
        detail: "Visitors immediately confirm they landed in the right place after clicking your ad or link.",
      },
      {
        title: "Sub-second load speed",
        detail: "Fast static delivery so paid clicks never bounce waiting for heavy scripts.",
      },
    ],
    deliverables: [
      "Conversion Wireframe & Offer Framing",
      "Custom Desktop + Mobile Visual Design",
      "Fast Production Build & Form/Checkout Wiring",
      "Analytics Event Tracking Readiness",
    ],
    steps: [
      { step: "01", title: "Offer & Objection Framing", detail: "Lock headline hook, social proof, and single CTA." },
      { step: "02", title: "High-Craft Page Design", detail: "Design responsive desktop & mobile layouts in Figma." },
      { step: "03", title: "Fast Build & Launch", detail: "Ship clean code with forms, redirects, and speed QA." },
    ],
    faqs: [
      {
        question: "How fast can a landing page ship?",
        answer: "Most single-goal landing pages go from kickoff to live URL in 7 to 14 days.",
      },
    ],
  },
  {
    parentSlug: "website-design",
    parentName: "Website Design",
    slug: "website-maintenance",
    href: "/services/website-design/website-maintenance/",
    name: "Website Maintenance & Support",
    seoTitle: "Website Maintenance & Support Packages in India",
    shortTag: "Website Design · Support",
    stage: "Launch",
    h1: "Website maintenance & ongoing support so your site stays fast after launch.",
    intro:
      "Structured post-launch support packages with clear coverage, predictable response times, and zero surprise billing — keeping your site secure, updated, and sharp as your business evolves.",
    whoItIsFor:
      "Intent Studios launch clients and growing teams wanting a reliable senior partner for ongoing updates.",
    notAFit:
      "Full ground-up rebuilds, custom backend software engineering, or paid marketing.",
    timeline: "Monthly / Quarterly retainer",
    photo: PHOTOS.scatteredCard,
    highlights: [
      {
        title: "Predictable response times",
        detail: "Clear turnaround SLAs for content updates, bug fixes, and urgent launch changes.",
      },
      {
        title: "Performance & uptime hygiene",
        detail: "Dependency updates, broken-link checks, Core Web Vitals monitoring, and backup checks.",
      },
      {
        title: "On-system design consistency",
        detail: "New sections and announcements always match your typography, spacing, and brand tokens.",
      },
    ],
    deliverables: [
      "Scheduled Dependency, Security & Uptime Checks",
      "Monthly Copy, Image & Section Updates",
      "Core Web Vitals & Mobile QA Monitoring",
      "Direct Priority Channel with Clear Response SLAs",
    ],
    extraSection: {
      eyebrow: "Maintenance packages",
      heading: "Three clear tiers — zero hidden hourly surprises.",
      items: [
        {
          title: "01 · Essential Care",
          detail: "Uptime & security monitoring, monthly dependency updates, backups, and up to 2 minor text/image edits per month. 48-hour business response.",
        },
        {
          title: "02 · Growth Support",
          detail: "Everything in Essential plus new sections, seasonal campaign banners, SEO metadata updates, and monthly speed QA. 24-hour business response.",
        },
        {
          title: "03 · Dedicated Partner",
          detail: "Priority same-day/next-day turnaround, new landing pages, iterative CRO refinements, and ongoing design-system expansion. Out of scope: full replatforms, paid ads, and custom backend software.",
        },
      ],
    },
    steps: [
      { step: "01", title: "Baseline Audit & Access", detail: "Set up monitoring, backups, and a direct request channel." },
      { step: "02", title: "Ongoing Monthly Care", detail: "Ship content updates, new blocks, and routine hygiene checks." },
      { step: "03", title: "Monthly Health Summary", detail: "Brief check-in confirming speed, uptime, and completed updates." },
    ],
    faqs: [
      {
        question: "What is out of scope for website maintenance packages?",
        answer:
          "Full website redesigns, custom backend/ERP software engineering, paid ad management, and third-party server hosting fees are outside standard maintenance and scoped separately.",
      },
    ],
  },

  // =========================================================================
  // 2. PRODUCT DESIGN — 3 SUB-SERVICES (DESIGN ONLY, NO AUDITS)
  // =========================================================================
  {
    parentSlug: "product-design",
    parentName: "Product Design",
    slug: "mobile-app-design",
    href: "/services/product-design/mobile-app-design/",
    name: "Mobile App Design",
    seoTitle: "Mobile App UI/UX Design Studio in India (iOS & Android)",
    shortTag: "Product Design · Mobile",
    stage: "Launch",
    h1: "Mobile app UI/UX design from user flows to engineering-ready screens.",
    intro:
      "For founders and businesses building an iOS or Android app. End-to-end user flows, wireframes, high-craft UI, and interactive Figma prototype handover — pure product design, no standalone audits.",
    whoItIsFor:
      "Founders and product teams building consumer, fitness, campus, or SaaS companion mobile apps.",
    notAFit:
      "Standalone UX audit PDFs or native iOS/Android backend engineering.",
    proofLabel: "Proof: ClickPick (Campus Print App) & VigorX (Fitness Habit App)",
    timeline: "4–6 weeks",
    photo: PROJECT_PHOTOS["sola-pilates-club"],
    highlights: [
      {
        title: "End-to-end user flows & wireframes",
        detail: "Map onboarding, core loops, and edge states before pushing pixels so engineers build without guesswork.",
      },
      {
        title: "Native ergonomic UI craft",
        detail: "Thumb-friendly navigation, 44px+ touch targets, and crisp Light/Dark mode parity.",
      },
      {
        title: "Interactive prototype handover",
        detail: "Clickable Figma prototypes plus tokenized component specs ready for React Native, Flutter, Swift, or Kotlin.",
      },
    ],
    deliverables: [
      "Complete User Flows & Wireframes",
      "iOS / Android High-Craft Screen Library",
      "Tokenized Figma Component System",
      "Interactive Prototype & Developer Handover Specs",
    ],
    steps: [
      { step: "01", title: "Flows & Wireframes", detail: "Lock core screens, navigation, and user journeys." },
      { step: "02", title: "UI & Component System", detail: "Craft final screens, states, and reusable Figma tokens." },
      { step: "03", title: "Prototype & Dev Handoff", detail: "Walk engineering through interactive specs and edge cases." },
    ],
    faqs: [
      {
        question: "Do you code the mobile app or deliver design + prototype handover?",
        answer:
          "Product Design is design-focused: we deliver complete user flows, wireframes, final UI screens, design tokens, and interactive prototypes structured for your engineering team.",
      },
    ],
  },
  {
    parentSlug: "product-design",
    parentName: "Product Design",
    slug: "web-app-dashboard-design",
    href: "/services/product-design/web-app-dashboard-design/",
    name: "Web App & Dashboard Design",
    seoTitle: "Web App & SaaS Dashboard UI/UX Design in India",
    shortTag: "Product Design · Web Apps",
    stage: "Launch",
    h1: "Web app & dashboard design built for data-heavy workflows and clarity.",
    intro:
      "For admin panels, merchant dashboards, CRMs, and internal operational tools. We turn complex tables, multi-role permissions, and dense workflows into calm interfaces teams actually enjoy using.",
    whoItIsFor:
      "B2B SaaS teams, marketplace operators, and businesses building merchant portals or internal admin dashboards.",
    notAFit:
      "Standalone UX audits or custom backend API engineering.",
    proofLabel: "Proof: ClickPick Merchant Dashboard & Fitness Champion Gym Dashboard",
    timeline: "4–8 weeks",
    photo: PROJECT_PHOTOS["pulseflow-os"],
    highlights: [
      {
        title: "Data-dense screen clarity",
        detail: "Structured tables, filters, bulk actions, and KPI summaries that stay readable at real operational scale.",
      },
      {
        title: "Multi-role & edge-state architecture",
        detail: "Every screen covers admin/staff roles, empty states, loading states, and validation cleanly.",
      },
      {
        title: "Scalable Figma design system",
        detail: "Component variants and tokens built to map 1:1 to React, Next.js, or Tailwind.",
      },
    ],
    deliverables: [
      "Role & Workflow Information Architecture",
      "Dashboard, Table, Modal & Settings Screen Suite",
      "Tokenized Web App Design System",
      "Clickable Prototype & Engineering Handoff",
    ],
    steps: [
      { step: "01", title: "Role & Data Mapping", detail: "Organize user roles, key metrics, and daily operational tasks." },
      { step: "02", title: "Core Screen Design", detail: "Design dashboards, tables, forms, and responsive states." },
      { step: "03", title: "System & Dev Sync", detail: "Deliver clean Figma components and handover notes." },
    ],
    faqs: [
      {
        question: "Can you design both the customer-facing app and the merchant/admin dashboard together?",
        answer:
          "Yes — as we did for ClickPick and Fitness Champion, designing both sides together keeps terminology, visual language, and engineering components unified.",
      },
    ],
  },
  {
    parentSlug: "product-design",
    parentName: "Product Design",
    slug: "mvp-product-design",
    href: "/services/product-design/mvp-product-design/",
    name: "MVP & Startup Product Design",
    seoTitle: "MVP Product UI/UX Design for Startups in India",
    shortTag: "Product Design · Startup MVP",
    stage: "Later",
    h1: "Zero-to-one MVP product design shipped at startup speed.",
    intro:
      "For early-stage founders who need a credible, clickable first version designed fast — clear enough for engineers to build immediately and polished enough to demo to investors and early customers.",
    whoItIsFor:
      "Pre-seed and seed founders validating a new software product or turning a service into an app.",
    notAFit:
      "Feature-bloated enterprise specs or standalone audit reports.",
    timeline: "3–5 weeks",
    photo: PROJECT_PHOTOS["vector-ledger"],
    highlights: [
      {
        title: "Ruthless MVP scope focus",
        detail: "Cut non-essential screens so your first release validates the core value proposition faster.",
      },
      {
        title: "Investor & customer-ready prototype",
        detail: "A high-craft interactive Figma prototype you can pitch and user-test before writing full backend code.",
      },
      {
        title: "Clean foundation for v2",
        detail: "Tokenized typography, color, and UI components that scale cleanly after launch.",
      },
    ],
    deliverables: [
      "Core MVP Scope & User Flows",
      "Key Product Screens & Interactive States",
      "Investor-Ready Clickable Prototype",
      "Starter Design System & Dev Handoff",
    ],
    steps: [
      { step: "01", title: "Scope Trim & Flows", detail: "Define the tightest v1 user journey worth shipping." },
      { step: "02", title: "Rapid UI Sprint", detail: "Design high-craft screens with weekly live reviews." },
      { step: "03", title: "Prototype & Handoff", detail: "Deliver clickable demo + clean Figma engineering specs." },
    ],
    faqs: [
      {
        question: "Can we start with just an idea and rough notes?",
        answer:
          "Yes. Our kickoff sprint turns rough product notes into structured user flows before visual design begins.",
      },
    ],
  },

  // =========================================================================
  // 3. BRANDING — 4 SUB-SERVICES (SYSTEMS, NOT CHEAP STANDALONE LOGOS)
  // =========================================================================
  {
    parentSlug: "branding",
    parentName: "Branding",
    slug: "brand-identity-design",
    href: "/services/branding/brand-identity-design/",
    name: "Brand Identity Design",
    seoTitle: "Brand Identity Design Studio in India",
    shortTag: "Branding · Identity System",
    stage: "Launch",
    h1: "Brand identity design built as a complete, usable visual system.",
    intro:
      "For new brands and rebrands that need positioning, logo marks, typography, color architecture, and practical guidelines that hold together across web, packaging, and print.",
    whoItIsFor:
      "Founders launching a serious new brand or upgrading from a DIY logo to a cohesive visual system.",
    notAFit:
      "Cheap standalone ₹5k logo contests or 20-concept logo-mill requests.",
    proofLabel: "Proof: SMI Stone (Complete Identity, Packaging & Brochure System)",
    timeline: "2–4 weeks",
    photo: PHOTOS.brandIdentityStudio,
    highlights: [
      {
        title: "Positioning & visual direction",
        detail: "Define the visual territory that separates you from category lookalikes before drawing marks.",
      },
      {
        title: "Typography, color & grid rules",
        detail: "Accessible Light/Dark palettes and disciplined font pairings that make your brand recognizable everywhere.",
      },
      {
        title: "Practical brand guidelines",
        detail: "A clear visual playbook your team, web developers, and printers can follow without guesswork.",
      },
    ],
    deliverables: [
      "Brand Visual Direction & Positioning Moodboards",
      "Primary Wordmark, Brand Mark & Responsive Lockups",
      "Color Palette (Hex / RGB / CMYK) & Typography System",
      "Practical Brand Guidelines Book & Vector Master Files",
    ],
    extraSection: {
      eyebrow: "Logo design inside the system",
      heading: "Why logo design lives here — not as a cheap standalone add-on.",
      items: [
        {
          title: "Primary Wordmark & Icon",
          detail: "Geometric, razor-sharp marks tested from 16px browser favicons up to signage and packaging.",
        },
        {
          title: "Lockups & Clearspace",
          detail: "Horizontal, stacked, monochrome, and reversed lockups so your mark never breaks on dark or light grounds.",
        },
        {
          title: "Real-World System Context",
          detail: "Every logo is stress-tested on your actual website, packaging, and collateral before final sign-off.",
        },
      ],
    },
    steps: [
      { step: "01", title: "Discovery & Territory", detail: "Align on market positioning, references, and visual direction." },
      { step: "02", title: "Identity Craft", detail: "Design logo suite, typography, color system, and real-world mockups." },
      { step: "03", title: "Guidelines & Masters", detail: "Deliver SVG/EPS/PDF vector masters and brand guidelines." },
    ],
    faqs: [
      {
        question: "Do you offer standalone logo design without brand guidelines?",
        answer:
          "No. A logo without typography, color contrast, and usage rules falls apart the moment it hits a website or box. Logo design is always crafted as part of a complete Brand Identity Design engagement.",
      },
    ],
  },
  {
    parentSlug: "branding",
    parentName: "Branding",
    slug: "packaging-design",
    href: "/services/branding/packaging-design/",
    name: "Packaging Design",
    seoTitle: "Packaging Design Studio for D2C & Product Brands in India",
    shortTag: "Branding · Packaging",
    stage: "Launch",
    h1: "Packaging design built to sell on the shelf and on screen.",
    intro:
      "For D2C and product brands needing clear layout hierarchy, structural packaging coordination, and print-ready files that justify your price point and photograph effortlessly.",
    whoItIsFor:
      "D2C, FMCG, lifestyle, and material product brands launching new SKUs or refreshing dated packaging.",
    notAFit:
      "Physical printing/manufacturing fulfillment (we deliver verified pre-press files for your printer).",
    proofLabel: "Proof: SMI Stone (Packaging & Product Presentation)",
    timeline: "2–4 weeks",
    photo: PHOTOS.packagingDesignStudio,
    highlights: [
      {
        title: "Shelf & e-commerce legibility",
        detail: "Front-of-pack hierarchy engineered to read cleanly both in-hand and as a 200px mobile thumbnail.",
      },
      {
        title: "Dieline & structural accuracy",
        detail: "Careful alignment across folds, creases, barcodes, legal text, and special finishes (foil, emboss, spot UV).",
      },
      {
        title: "Print-ready pre-press files",
        detail: "CMYK, Pantone callouts, proper bleed, and outlined vector PDFs ready straight for production.",
      },
    ],
    deliverables: [
      "Primary Packaging & Label Layout System",
      "SKU Variant Adaptation Rules",
      "3D / Studio Visual Mockups for Sign-Off",
      "CMYK Print-Ready Dieline Files (AI / PDF)",
    ],
    steps: [
      { step: "01", title: "Dieline & Regulatory Brief", detail: "Collect printer dielines, dimensions, and required pack copy." },
      { step: "02", title: "Layout & 3D Mockups", detail: "Design front/back hierarchy and inspect realistic mockups." },
      { step: "03", title: "Pre-Press Export", detail: "Deliver print-checked CMYK files with bleed and finish specs." },
    ],
    faqs: [
      {
        question: "Do you handle multi-SKU product lines?",
        answer:
          "Yes. Once we lock the master packaging system on your hero SKU, rolling it out across flavors, sizes, or variants is fast and consistent.",
      },
    ],
  },
  {
    parentSlug: "branding",
    parentName: "Branding",
    slug: "print-collateral-design",
    href: "/services/branding/print-collateral-design/",
    name: "Print & Collateral Design",
    seoTitle: "Brochure, Catalog & Print Collateral Design in India",
    shortTag: "Branding · Print",
    stage: "Launch",
    h1: "Brochures, product catalogs & print collateral built to close offline deals.",
    intro:
      "Editorial-grade company brochures, B2B product catalogs, and sales collateral designed for clarity and tactile authority. Posters, standees, and event banners are available as add-on deliverables.",
    whoItIsFor:
      "Manufacturers, B2B firms, exporters, real estate brands, and studios presenting physically or via PDF.",
    notAFit:
      "One-off cheap flyer/poster jobs disconnected from a broader brand or collateral scope.",
    proofLabel: "Proof: SMI Brochure & Product Catalog",
    timeline: "1–3 weeks",
    photo: PHOTOS.printCollateralWellness,
    highlights: [
      {
        title: "Editorial catalog & brochure pacing",
        detail: "Clean typographic grids, scannable specification tables, and breathing room so buyers actually read.",
      },
      {
        title: "Print & digital PDF parity",
        detail: "Delivered both as CMYK print-ready PDFs with bleed and compressed interactive PDFs for WhatsApp/email.",
      },
      {
        title: "Add-on collateral when needed",
        detail: "Posters, trade-show standees, banners, and folders can be added seamlessly to any collateral engagement.",
      },
    ],
    deliverables: [
      "Company Brochures & B2B Product Catalogs",
      "Sales One-Pagers & Capability Profiles",
      "Add-On Deliverables: Posters, Banners & Event Standees",
      "CMYK Print-Ready + Lightweight Digital PDFs",
    ],
    steps: [
      { step: "01", title: "Content & Page Map", detail: "Structure page flow, product tables, and photography slots." },
      { step: "02", title: "Master Spread Design", detail: "Lock the visual grid on opening spreads before full layout." },
      { step: "03", title: "Print & Digital Export", detail: "Deliver press-ready CMYK files and shareable PDFs." },
    ],
    faqs: [
      {
        question: "Can we add event posters or banners alongside our brochure or catalog?",
        answer:
          "Yes — posters, banners, and standees are offered as add-on deliverables inside Print & Collateral Design so all your sales material stays visually unified.",
      },
    ],
  },
  {
    parentSlug: "branding",
    parentName: "Branding",
    slug: "pitch-deck-design",
    href: "/services/branding/pitch-deck-design/",
    name: "Pitch Deck Design",
    seoTitle: "Investor & Sales Pitch Deck Design Studio in India",
    shortTag: "Branding · Pitch Decks",
    stage: "Later",
    h1: "Pitch deck design that makes investors and enterprise buyers pay attention.",
    intro:
      "For founders raising capital or pitching high-ticket clients. Clear narrative pacing, custom diagrams, and crisp slide hierarchy that turns cluttered bullet slides into a sharp story.",
    whoItIsFor:
      "Startup founders raising pre-seed/seed/Series A rounds and agencies pitching enterprise retainers.",
    notAFit:
      "Financial modeling or investor introductions.",
    timeline: "1–2 weeks",
    photo: PHOTOS.pitchDeckWellness,
    highlights: [
      {
        title: "One clear idea per slide",
        detail: "Eliminate dense paragraphs so investors grasp your traction, market, and moat in seconds.",
      },
      {
        title: "Custom visual diagrams & data",
        detail: "Clean charts, product frames, and architecture diagrams matched strictly to your brand.",
      },
      {
        title: "Editable slide masters",
        detail: "Delivered in Figma, Pitch, or Google Slides / PowerPoint so your team can tweak numbers anytime.",
      },
    ],
    deliverables: [
      "Narrative Flow & Slide Hierarchy Polish",
      "12–20 Custom Designed Deck Slides",
      "Custom Charts, Diagrams & Product Frames",
      "Editable Master File + High-Res Share PDF",
    ],
    steps: [
      { step: "01", title: "Story Outline", detail: "Tighten slide-by-slide narrative and key proof points." },
      { step: "02", title: "Visual Direction", detail: "Approve 3 hero slides before building the full deck." },
      { step: "03", title: "Final Deck & Export", detail: "Deliver editable deck + crisp PDF for investor outreach." },
    ],
    faqs: [
      {
        question: "Will we be able to edit text and metrics before investor meetings?",
        answer:
          "Yes. We hand over clean editable templates alongside the print/email PDF.",
      },
    ],
  },

  // =========================================================================
  // 4. AI CONTENT — 6 SUB-SERVICES (CONTENT PRODUCTION ONLY, NO PAID ADS)
  // =========================================================================
  {
    parentSlug: "ai-content",
    parentName: "AI Content",
    slug: "ai-video-ads-ugc",
    href: "/services/ai-content/ai-video-ads-ugc/",
    name: "AI Video Ads & UGC",
    seoTitle: "AI Video Ads & AI UGC Studio in India",
    shortTag: "AI Content · Video Ads",
    stage: "Launch",
    h1: "AI video ads & UGC creative produced at volume without a physical shoot.",
    intro:
      "For D2C and consumer brands needing scroll-stopping short-form ad creatives and UGC-style product videos fast. Pure creative production — we produce the assets, we do not run paid media buying.",
    whoItIsFor:
      "D2C brands and growth teams testing multiple creative hooks and UGC angles every month.",
    notAFit:
      "Paid ad account management, Meta/Google media buying, or performance marketing retainers.",
    proofLabel: "Sample reels & brand commercial concepts available on request",
    timeline: "1–2 weeks",
    photo: PHOTOS.videoProduction,
    highlights: [
      {
        title: "Multi-hook creative volume",
        detail: "Produce multiple opening hooks and visual angles per concept so your ad team can test faster.",
      },
      {
        title: "Strict product fidelity",
        detail: "Art-directed AI workflows locked to your real product packaging and brand palette — never warped labels.",
      },
      {
        title: "Ready for Meta, Reels & Shorts",
        detail: "Delivered in clean 9:16, 4:5, and 1:1 formats with captions, pacing, and sound design.",
      },
    ],
    deliverables: [
      "Ad Concepting & Conversion Hook Scripts",
      "AI Commercial & UGC-Style Short-Form Videos",
      "Multi-Hook Testing Variations",
      "9:16, 4:5 & 1:1 Ready-to-Run Exports",
    ],
    steps: [
      { step: "01", title: "Product & Hook Matrix", detail: "Align on real product assets, buyer pain points, and scripts." },
      { step: "02", title: "AI Production & Edit", detail: "Generate art-directed scenes, voice/UGC, motion, and sound." },
      { step: "03", title: "Multi-Format Delivery", detail: "Deliver polished ad creative files ready for your media buyer." },
    ],
    faqs: [
      {
        question: "Do you run our Meta or YouTube ad campaigns after producing the videos?",
        answer:
          "No. AI Content at Intent Studios is strictly creative production — we deliver high-performing video creatives for your internal team or performance agency to run.",
      },
    ],
  },
  {
    parentSlug: "ai-content",
    parentName: "AI Content",
    slug: "ai-short-drama-series",
    href: "/services/ai-content/ai-short-drama-series/",
    name: "AI Short-Form Series",
    seoTitle: "AI Short-Form Drama & Narrative Video Series Production in India",
    shortTag: "AI Content · Series",
    stage: "Launch",
    h1: "AI short-form narrative series built to earn repeat viewers and brand recall.",
    intro:
      "For personal brands and ambitious businesses that want serialized, story-driven episodes (AI short dramas) instead of forgettable one-off posts — engineered for watch time and bingeable retention.",
    whoItIsFor:
      "Consumer brands, founders, and media-first businesses building distinctive serialized short-form storytelling.",
    notAFit:
      "Paid ad buying or generic stock-footage quote reels.",
    proofLabel: "Sample AI short-form episode available to preview on a discovery call",
    timeline: "2–3 weeks pilot · Monthly episodes",
    photo: PHOTOS.shortFormSeries,
    highlights: [
      {
        title: "Consistent characters & visual world",
        detail: "Cohesive visual direction, recurring characters, and cinematic lighting maintained across every episode.",
      },
      {
        title: "Serialized hooks & cliffhangers",
        detail: "Tight 45–90 second episode arcs written to pull viewers from Part 1 straight to Part 2.",
      },
      {
        title: "Sound design & cinema pacing",
        detail: "Voice performance, ambient soundscapes, and crisp editing that feel directed rather than auto-generated.",
      },
    ],
    deliverables: [
      "Series Concept, Visual Bible & Character Locks",
      "Episode Scripts & Cliffhanger Story Arcs",
      "AI Cinematic Visuals, Voice & Sound Design",
      "Vertical 9:16 Master Exports + Cover Frames",
    ],
    steps: [
      { step: "01", title: "World & Pilot Script", detail: "Lock character style, tone, and opening episode arc." },
      { step: "02", title: "Episode Production", detail: "Direct AI cinematography, dialogue, sound, and pacing." },
      { step: "03", title: "Series Rollout", detail: "Deliver ready-to-publish episodes on a repeatable cadence." },
    ],
    faqs: [
      {
        question: "Can we start with a single pilot episode before committing to a full series?",
        answer:
          "Yes. Most brands start with a 1–3 episode pilot to lock character consistency and audience response before scaling to monthly batches.",
      },
    ],
  },
  {
    parentSlug: "ai-content",
    parentName: "AI Content",
    slug: "social-media-content",
    href: "/services/ai-content/social-media-content/",
    name: "Social Media Content",
    seoTitle: "Social Media Content & Creative Production in India",
    shortTag: "AI Content · Social",
    stage: "Launch",
    h1: "Social media content systems built for visual authority — zero paid ad bloat.",
    intro:
      "Content strategy, monthly calendars, editorial carousels, and short-form reels crafted to keep your Instagram and LinkedIn sharp. Done-for-you posting is offered only for a small number of retainer clients, with no paid ads.",
    whoItIsFor:
      "Founders, consultants, and D2C brands whose social feeds look disconnected from the quality of their product.",
    notAFit:
      "Paid social advertising, media buying, or viral-gimmick growth hacking.",
    proofLabel: "Proof: Client Instagram & visual content systems",
    timeline: "Monthly retainer",
    photo: PHOTOS.socialMediaContent,
    highlights: [
      {
        title: "Strategy & editorial calendar",
        detail: "Clear weekly content pillars tying social attention directly back to your brand and offer.",
      },
      {
        title: "Carousels, reels & visual consistency",
        detail: "Studio-grade design templates, typography discipline, and crisp short-form edits.",
      },
      {
        title: "Selective done-for-you publishing",
        detail: "Limited retainer slots include scheduling & posting — strictly organic content production, never paid ads.",
      },
    ],
    deliverables: [
      "Content Pillars & Monthly Editorial Calendar",
      "Custom Instagram / LinkedIn Carousels & Static Visuals",
      "Short-Form Reels & Branded Cover Frames",
      "Optional Done-For-You Posting (Limited Retainer Slots)",
    ],
    steps: [
      { step: "01", title: "Feed Audit & Pillars", detail: "Define grid system, visual rules, and monthly topics." },
      { step: "02", title: "Batch Creative Production", detail: "Produce and approve all carousels, reels, and captions upfront." },
      { step: "03", title: "Deliver or Publish", detail: "Hand over ready-to-post folders or schedule for retainer clients." },
    ],
    faqs: [
      {
        question: "Do you handle daily posting and community management for every client?",
        answer:
          "We focus first on high-craft content production. Done-for-you posting is reserved for a small number of monthly retainer clients, and we never run paid social ads.",
      },
    ],
  },
  {
    parentSlug: "ai-content",
    parentName: "AI Content",
    slug: "ai-talking-head-videos",
    href: "/services/ai-content/ai-talking-head-videos/",
    name: "AI Talking-Head Videos",
    seoTitle: "AI Talking-Head Video Production Studio in India",
    shortTag: "AI Content · Talking Head",
    stage: "Later",
    h1: "AI talking-head videos with custom motion graphics and brand polish.",
    intro:
      "Consistent founder or presenter talking-head videos without weekly camera setups — paired with crisp scripting, kinetic typography, custom motion callouts, and studio-grade audio.",
    whoItIsFor:
      "Busy founders, educators, and brands needing regular educational or product explainer videos without studio shoots.",
    notAFit:
      "Deceptive impersonation or paid ad account management.",
    timeline: "1–2 weeks setup · Monthly batch",
    photo: PHOTOS.talkingHeadVideo,
    highlights: [
      {
        title: "Natural pacing & motion graphics",
        detail: "Layered with custom UI callouts, diagrams, and kinetic typography so viewers stay hooked.",
      },
      {
        title: "Consistent brand presentation",
        detail: "Clean framing, lighting, and captions locked to your brand identity across every clip.",
      },
      {
        title: "Rapid script-to-video turnaround",
        detail: "Approve scripts in batches and receive ready-to-publish vertical and horizontal videos.",
      },
    ],
    deliverables: [
      "Script Adaptation & Hook Polish",
      "AI Presenter / Talking-Head Production",
      "Custom Motion Graphics, B-Roll & Captions",
      "4K / 9:16 Final Masters",
    ],
    steps: [
      { step: "01", title: "Style & Voice Lock", detail: "Define presenter aesthetic, tone, and motion rules." },
      { step: "02", title: "Script & Visual Edit", detail: "Produce talking-head clips layered with custom motion graphics." },
      { step: "03", title: "Review & Export", detail: "Deliver clean masters ready for LinkedIn, Reels, or YouTube." },
    ],
    faqs: [
      {
        question: "Can you also edit real camera talking-head footage with advanced motion graphics?",
        answer:
          "Yes. Whether you send raw camera clips or use an AI presenter workflow, we apply the same custom motion graphics, pacing, and sound design.",
      },
    ],
  },
  {
    parentSlug: "ai-content",
    parentName: "AI Content",
    slug: "ai-faceless-content",
    href: "/services/ai-content/ai-faceless-content/",
    name: "AI Faceless 2D/3D Content",
    seoTitle: "AI Faceless 2D & 3D Video Content Studio in India",
    shortTag: "AI Content · Faceless",
    stage: "Later",
    h1: "AI faceless 2D & 3D content built for high-retention channels.",
    intro:
      "Distinctive faceless YouTube, Instagram, and brand storytelling channels using stylized 2D/3D AI visuals, custom motion graphics, sound design, and high-CTR thumbnail systems.",
    whoItIsFor:
      "Creators, media brands, and businesses building scalable faceless content channels without relying on on-camera talent.",
    notAFit:
      "Low-effort automated spam channels or paid ad management.",
    timeline: "1–2 weeks setup · Monthly batch",
    photo: PHOTOS.facelessContent,
    highlights: [
      {
        title: "Ownable 2D/3D visual style",
        detail: "Bespoke art direction so your channel looks immediately recognizable instead of generic stock.",
      },
      {
        title: "Retention-first editing & sound",
        detail: "Tight visual rhythm, kinetic callouts, and layered SFX engineered for watch time.",
      },
      {
        title: "Thumbnail & packaging system",
        detail: "Cohesive channel branding and click-worthy thumbnail templates.",
      },
    ],
    deliverables: [
      "Channel Visual Style Bible & Thumbnail System",
      "Retention-Paced Scripts & Storyboards",
      "Stylized 2D/3D AI Visuals & Motion Editing",
      "YouTube Long-Form & Shorts/Reels Exports",
    ],
    steps: [
      { step: "01", title: "Visual Style Lock", detail: "Establish your 2D/3D aesthetic, voiceover tone, and pacing." },
      { step: "02", title: "Production Pipeline", detail: "Generate art-directed visuals, animate, and mix audio." },
      { step: "03", title: "Delivery & Thumbnails", detail: "Ship final episodes paired with matching thumbnails." },
    ],
    faqs: [
      {
        question: "Do you produce both YouTube long-form and vertical Shorts/Reels?",
        answer:
          "Yes — we tailor the pipeline for long-form episodes, vertical short-form clips, or both together.",
      },
    ],
  },
  {
    parentSlug: "ai-content",
    parentName: "AI Content",
    slug: "ai-product-visuals",
    href: "/services/ai-content/ai-product-visuals/",
    name: "AI Product Visuals & Static Ads",
    seoTitle: "AI Product Photography & Static Ad Creatives Studio in India",
    shortTag: "AI Content · Product Visuals",
    stage: "Later",
    h1: "AI product visuals & static ads that look like a real studio shoot.",
    intro:
      "Art-directed product photography, lifestyle scenes, seasonal campaign banners, and high-contrast static ad creatives generated from your real product photos — zero six-week shoot bottlenecks.",
    whoItIsFor:
      "D2C, skincare, fragrance, apparel, and consumer product brands needing fresh PDP and campaign visuals fast.",
    notAFit:
      "AI-generated fake founder headshots or paid ad buying.",
    proofLabel: "Proof: Bergaria Luxury (Zero-Shoot Perfume Catalogue & Campaign)",
    timeline: "1–2 weeks",
    photo: PHOTOS.productVisualsStudio,
    highlights: [
      {
        title: "True-to-label product fidelity",
        detail: "Every bottle, label, and texture is anchored to your real product photography and manually retouched.",
      },
      {
        title: "Campaign & PDP ready",
        detail: "Consistent lighting, reflections, and color grading sized for Shopify PDPs, hero banners, and static ads.",
      },
      {
        title: "Seasonal & SKU speed",
        detail: "Spin up festive campaigns, new backgrounds, and static ad variations in days rather than weeks.",
      },
    ],
    deliverables: [
      "Hero Product Stills & Lifestyle Environments",
      "High-Contrast Static Ad Creative Variations",
      "Manual Retouching & Brand Color Grading",
      "Web, PDP & Paid Social Aspect Ratio Pack",
    ],
    steps: [
      { step: "01", title: "Reference Photos & Mood", detail: "Review real product photos and lock lighting/environment references." },
      { step: "02", title: "AI Staging & Retouch", detail: "Generate scenes, composite exact labels, and color-grade." },
      { step: "03", title: "Multi-Ratio Delivery", detail: "Export clean web, PDP, and ad-ready files." },
    ],
    faqs: [
      {
        question: "Will our product labels or packaging text get distorted by AI?",
        answer:
          "Never. We composite and retouch your exact packaging artwork in post-production so every word, logo, and material reflection stays 100% accurate.",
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

export function getSubServicesByParent(parentSlug: ServiceSlug): SubServicePageData[] {
  return SUB_SERVICES.filter((item) => item.parentSlug === parentSlug);
}
