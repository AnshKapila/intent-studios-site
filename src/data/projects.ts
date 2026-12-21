import type { ServiceSlug } from "./services";

export type IndustrySlug =
  | "fitness-wellness"
  | "d2c-brands"
  | "startups-saas"
  | "professional-services";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  outcomeTitle: string;
  clientLabel: string;
  isPlaceholder?: boolean;
  featured: boolean;
  serviceSlug: ServiceSlug;
  serviceName: string;
  industrySlug: IndustrySlug;
  industryLabel: string;
  tags: string[];
  role: string;
  timeline: string;
  liveUrl?: string;
  atAGlance: {
    client: string;
    whatWeDid: string;
    time: string;
    result: string;
  };
  situation: string;
  decisions: string[];
  whatWeMade: {
    label: string;
    description: string;
  }[];
  resultDetail: string;
  clientQuote: {
    quote: string;
    name: string;
    role: string;
    company: string;
    credibilityLine: string;
    isPlaceholder?: boolean;
  };
  underTheHood: {
    stack: string[];
    architectureNotes: string[];
  };
  visualTheme: {
    accent: string;
    surface: string;
    layout: "browser" | "mobile" | "editorial" | "product";
  };
  beforeAfter?: {
    beforeImage?: string;
    beforeAlt?: string;
    afterImage: string;
    afterAlt: string;
    domainLabel: string;
    beforePainPoints?: string[];
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "furrytail",
    title: "Furrytail",
    outcomeTitle:
      "Editorial D2C pet care storefront built around radical ISO 16128-2 ingredient transparency",
    clientLabel: "Furrytail — D2C & Product Brands",
    featured: true,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "d2c-brands",
    industryLabel: "D2C & Product Brands",
    tags: ["Web Design", "D2C Ecommerce", "UX Design", "Brand Strategy"],
    role: "End-to-End Web Design, Digital Storefront Architecture & Brand Strategy",
    timeline: "4–5 weeks",
    liveUrl: "https://furrytailjoy.com/",
    atAGlance: {
      client: "Furrytail",
      whatWeDid: "Editorial D2C storefront, interactive ingredient transparency matrix, and guided product quiz",
      time: "4–5 weeks",
      result: "7 core formulations and 12 curated ritual bundles unified in a clinical-trust D2C shopping flow",
    },
    situation:
      "Furrytail is an Indian direct-to-consumer pet care brand formulating 99.5% natural-origin, probiotic-preserved grooming products for dogs and cats. In a market crowded with vague herbal claims, they needed a storefront built around radical ingredient transparency.",
    decisions: [
      "Designed an interactive 'Nothing List' exclusion matrix and ISO 16128-2 ingredient transparency breakdown alongside veterinarian insights.",
      "Structured shopping around 4 clear care pillars (Ritual, Defense, Remedy, Refresh) and a 2-step 'Find Your Product' quiz.",
      "Paired warm alabaster and muted sage-olive editorial styling with conversion-first bundle pathways.",
    ],
    whatWeMade: [
      { label: "Editorial D2C Storefront", description: "Custom shopping experience for 7 core formulations and 12 ritual bundles." },
      { label: "Transparency & Quiz UX", description: "Interactive exclusion matrix and 2-step guided product finder." },
      { label: "Vet-Authored Journal", description: "Educational content hub engineered for organic pet-parent discovery." },
    ],
    resultDetail:
      "Launched furrytailjoy.com uniting clinical pet-care credibility, guided product discovery, and smooth pan-India checkout.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Furrytail Team",
      role: "Founders",
      company: "Furrytail",
      credibilityLine: "D2C E-commerce · Pet Care",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Next.js", "TypeScript", "E-commerce UX", "Technical SEO"],
      architectureNotes: [
        "Mobile-first product discovery flow with quiz routing and curated bundle upsells.",
        "Clean editorial typography and fast static asset delivery.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#171412", layout: "product" },
    beforeAfter: {
      beforeImage: "/images/projects/before/furrytail-before.jpg",
      beforeAlt: "Furrytail previous website design before Intent Studios redesign",
      afterImage: "/images/projects/furrytail.png",
      afterAlt: "Furrytail redesigned editorial D2C pet care desktop storefront",
      domainLabel: "furrytailjoy.com",
      beforePainPoints: [
        "Generic template storefront with buried ingredient proof",
        "No guided discovery path between shampoos, dry foams, and ritual bundles",
        "Weak visual trust hierarchy for skeptical Indian pet parents",
      ],
    },
  },
  {
    slug: "the-roadsides",
    title: "The Roadsides",
    outcomeTitle:
      "Civic non-profit web platform transforming grassroots urban greening into donor and CSR trust",
    clientLabel: "The Roadsides — NGO & Non-Profit",
    featured: true,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "professional-services",
    industryLabel: "NGO & Civic Impact",
    tags: ["Web Design", "Non-Profit & Civic", "UX Design", "Editorial Strategy"],
    role: "Editorial Strategy, UX Architecture & Modular Next.js Web Build",
    timeline: "3–4 weeks",
    liveUrl: "https://theroadsides.co.in/",
    atAGlance: {
      client: "Vibrant Walkable Roadsides Foundation",
      whatWeDid: "Complete non-profit web presence, impact storytelling, and donate/volunteer/CSR pathways",
      time: "3–4 weeks",
      result: "Credible civic platform ready for local volunteers, individual donors, and corporate CSR partners",
    },
    situation:
      "The Roadsides (Vibrant Walkable Roadsides Foundation, Section 8 non-profit in Faridabad, Haryana, founded by Seema Chowdhry Dhawan) needed a transparent digital platform to turn grassroots cleanups and sapling drives into scalable donor and CSR partnerships.",
    decisions: [
      "Highlighted founder credibility, field impact galleries, and the illustrated habit book 'Baby Steps to Green Revolution'.",
      "Created three frictionless participation paths: Donate, Volunteer, and Corporate CSR Partner.",
      "Built a modular Next.js architecture supporting ongoing field stories and ground-work proof.",
    ],
    whatWeMade: [
      { label: "Impact & Storytelling Architecture", description: "Editorial layout balancing warmth, civic transparency, and real ground-work proof." },
      { label: "Donate, Volunteer & CSR Flows", description: "Dedicated conversion routes for individuals, volunteers, and corporate partners." },
      { label: "Field Insights & Book Hub", description: "Modular content system linking field stories and sustainability education." },
    ],
    resultDetail:
      "Delivered theroadsides.co.in as a credible, transparent digital foundation for civic action and corporate CSR conversations.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Seema Chowdhry Dhawan",
      role: "Founder",
      company: "The Roadsides",
      credibilityLine: "Non-Profit & Civic Platform",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Editorial UX"],
      architectureNotes: [
        "Modular field-story and gallery architecture for rapid impact updates.",
        "Fast mobile loading for on-ground volunteer and donor access.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#1E201D", layout: "editorial" },
    beforeAfter: {
      beforeImage: "/images/projects/before/the-roadsides-before.jpg",
      beforeAlt: "The Roadsides previous website design before Intent Studios redesign",
      afterImage: "/images/projects/theroadsides.png",
      afterAlt: "The Roadsides redesigned civic non-profit desktop website",
      domainLabel: "theroadsides.co.in",
      beforePainPoints: [
        "Scattered social updates without a central credible NGO home",
        "Unclear donate, volunteer, and corporate CSR partnership paths",
        "Founder credentials and on-ground field proof hidden from first view",
      ],
    },
  },
  {
    slug: "ansh-kapila-anchoring",
    title: "Ansh Kapila — Model & Anchor",
    outcomeTitle:
      "Commanding dark-editorial talent portfolio and one-click booking media kit for live events",
    clientLabel: "Ansh Kapila — Personal Brand & Portfolio",
    featured: false,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "professional-services",
    industryLabel: "Personal Brand & Talent",
    tags: ["Web Design", "Personal Brand", "Portfolio Website", "Editorial UX"],
    role: "Positioning, Editorial UI Design, Reel Showcase & Booking Funnel",
    timeline: "2–3 weeks",
    liveUrl: "https://ansh-anchoring.vercel.app/",
    atAGlance: {
      client: "Ansh Kapila",
      whatWeDid: "Dark-editorial portfolio, 9:16 hosting reel showcase, filterable 14-item credit archive, and media kit",
      time: "2–3 weeks",
      result: "Replaced scattered social links with a one-click booking engine for event organisers and casting directors",
    },
    situation:
      "With live stage and brand credits spanning Microsoft AI Tour, Toyota at Bharat Mobility Global Expo, Delhi Investor Summit, and 5,000+ attendee festivals, Ansh needed a singular digital portfolio and media kit built for high-stakes event organisers and marketing teams.",
    decisions: [
      "Engineered a dark editorial aesthetic with monochrome-to-color hover photography and vertical 9:16 hosting reels.",
      "Organized 14 appearances into filterable categories (Event Hosting, Brand Representation, Commercial & Modelling, Public Speaking).",
      "Placed direct WhatsApp and Media Kit download paths at every high-intent scroll point.",
    ],
    whatWeMade: [
      { label: "Dark Editorial Portfolio", description: "High-contrast visual system spotlighting stage presence and brand credits." },
      { label: "Interactive Reel & Credit Archive", description: "Vertical hosting reels paired with a filterable 14-item portfolio." },
      { label: "One-Click Booking & Media Kit", description: "Direct WhatsApp booking and organiser-ready credentials hub." },
    ],
    resultDetail:
      "Transformed a multi-disciplinary hosting and modelling profile into a commanding, conversion-ready digital media kit.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Ansh Kapila",
      role: "Event Host & Commercial Model",
      company: "New Delhi",
      credibilityLine: "Personal Brand & Portfolio Website",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Video"],
      architectureNotes: [
        "Fast-loading 9:16 vertical reel embeds and monochrome-to-color visual transitions.",
        "Direct WhatsApp booking conversion hooks for event organisers.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#0A0A0A", layout: "editorial" },
  },
  {
    slug: "ironform-athletics",
    title: "FitYard",
    outcomeTitle:
      "Community-driven fitness center brand website with AI-enhanced photography and technical SEO",
    clientLabel: "FitYard Gym — Fitness & Wellness",
    featured: true,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "fitness-wellness",
    industryLabel: "Fitness & Wellness",
    tags: ["Web Design", "SEO Optimization", "AI Product Imagery"],
    role: "Strategy, UX Architecture, Visual Design, AI Imagery & Full-Stack Build",
    timeline: "3–4 weeks",
    liveUrl: "https://fityard-web.vercel.app/",
    atAGlance: {
      client: "FitYard Gym",
      whatWeDid: "Brand website, AI-enhanced facility imagery, technical SEO implementation",
      time: "3–4 weeks",
      result: "Modern, welcoming digital flagship built for local search and trial enquiries",
    },
    situation:
      "FitYard Gym is a community-driven fitness center focused on helping students and families build healthier lifestyles beyond traditional bodybuilding culture. They needed a crisp, credible website paired with cohesive visual storytelling and strong local SEO.",
    decisions: [
      "Framed positioning around welcoming community fitness rather than intimidating bodybuilding clichés.",
      "Paired custom layout design with AI-enhanced photography for consistent studio-grade visual quality.",
      "Engineered clean technical SEO metadata, fast static delivery, and mobile-first trial enquiry paths.",
    ],
    whatWeMade: [
      { label: "Brand Website & Positioning", description: "Responsive flagship site tuned for local families and students." },
      { label: "AI-Enhanced Photography", description: "Art-directed visual system aligned with FitYard’s welcoming tone." },
      { label: "Technical SEO Foundation", description: "Clean semantic HTML, local schema, and fast mobile loads." },
    ],
    resultDetail:
      "Delivered a fast, cohesive web presence that clearly communicates FitYard’s community mission and simplifies trial visits.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "FitYard Team",
      role: "Founders",
      company: "FitYard Gym",
      credibilityLine: "Website Design & Build · Fitness & Wellness",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO"],
      architectureNotes: [
        "Static generation for sub-second mobile load speed.",
        "Clean heading hierarchy, canonicals, and structured metadata.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#141211", layout: "browser" },
  },
  {
    slug: "kora-botanicals",
    title: "Eqologiq",
    outcomeTitle:
      "Headless Next.js + WooCommerce D2C storefront, brand system, and technical + AI search SEO",
    clientLabel: "Eqologiq — D2C & Product Brands",
    featured: true,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "d2c-brands",
    industryLabel: "D2C & Product Brands",
    tags: ["UX Design", "Headless Ecommerce", "Technical SEO", "AI Search Optimization"],
    role: "Brand System, Content Strategy, Technical SEO & Headless Next.js Storefront",
    timeline: "5–6 weeks",
    liveUrl: "https://eqologiq.in/",
    atAGlance: {
      client: "Eqologiq",
      whatWeDid: "Full brand system, content strategy, technical & AI search SEO, headless Next.js + WooCommerce storefront",
      time: "5–6 weeks",
      result: "Fast, editorial D2C shopping experience built for organic and AI search discovery",
    },
    situation:
      "Eqologiq is an Indian direct-to-consumer brand selling plastic-free steel water bottles and vegan oral care products. They needed a distinct brand world and a high-speed storefront engineered to win both traditional and AI search.",
    decisions: [
      "Decoupled the frontend onto Next.js while keeping WooCommerce as the reliable commerce backend.",
      "Built a full brand visual system and product-first PDP hierarchy for plastic-free sustainable products.",
      "Implemented technical SEO and AI Search Optimization (structured data, clean copy architecture).",
    ],
    whatWeMade: [
      { label: "Headless Next.js Storefront", description: "Fast, mobile-first D2C experience powered by WooCommerce." },
      { label: "Brand & Content System", description: "Cohesive typography, color architecture, and product storytelling." },
      { label: "Technical & AI Search SEO", description: "Structured schema, clean canonicals, and search-ready product pages." },
    ],
    resultDetail:
      "Launched a sub-second headless D2C storefront uniting brand authority, clean checkout UX, and search-ready engineering.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Eqologiq Team",
      role: "Founders",
      company: "Eqologiq",
      credibilityLine: "Headless E-commerce · D2C & Product Brands",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Next.js", "WooCommerce", "TypeScript", "Technical SEO"],
      architectureNotes: [
        "Headless commerce architecture pairing Next.js speed with WooCommerce catalog management.",
        "Structured product schema and AI-search-friendly content hierarchy.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#171412", layout: "product" },
    beforeAfter: {
      beforeImage: "/images/projects/before/eqologiq-before.jpg",
      beforeAlt: "Eqologiq previous website design before Intent Studios redesign",
      afterImage: "/images/projects/eqologiq.jpg",
      afterAlt: "Eqologiq redesigned headless Next.js D2C desktop storefront",
      domainLabel: "eqologiq.in",
      beforePainPoints: [
        "Slow legacy storefront architecture hurting mobile and desktop conversion",
        "Flat product storytelling without clear plastic-free brand differentiation",
        "Missing technical SEO schema and AI-search-ready product structure",
      ],
    },
  },
  {
    slug: "pulseflow-os",
    title: "Fitness Champion",
    outcomeTitle:
      "Mobile fitness assessment app, AI-powered member report cards, and gym owner dashboard",
    clientLabel: "Fitness Champion — Product & AI Analytics",
    featured: true,
    serviceSlug: "product-design",
    serviceName: "Product & App Design",
    industrySlug: "startups-saas",
    industryLabel: "Startups & SaaS",
    tags: ["Product Design", "UX Design", "Mobile App", "AI & Analytics", "Dashboard"],
    role: "Product UX, Mobile Assessment Flow, AI Report Card System & Desktop Dashboard",
    timeline: "4–6 weeks",
    liveUrl: "https://gymchamp.vercel.app/",
    atAGlance: {
      client: "Fitness Champion",
      whatWeDid: "Trainer mobile assessment flow, AI-generated member report cards, desktop gym owner dashboard",
      time: "4–6 weeks",
      result: "End-to-end trial assessment and WhatsApp sharing workflow built for independent gyms in India",
    },
    situation:
      "Fitness Champion is a fitness assessment and recommendation system built for independent gyms in India. Trainers needed a structured assessment flow on their phone, while gym owners needed a desktop dashboard to review personalised AI report cards and share them with trial members via WhatsApp.",
    decisions: [
      "Designed a rapid, thumb-friendly mobile capture flow so trainers can score trial assessments on the gym floor.",
      "Created personalised, easy-to-read AI report cards tailored for instant WhatsApp sharing.",
      "Built a clean desktop command dashboard for gym owners to track leads and follow-ups.",
    ],
    whatWeMade: [
      { label: "Trainer Mobile Assessment App", description: "Guided step-by-step physical assessment capture on mobile." },
      { label: "AI Member Report Cards", description: "Personalised recommendations formatted for WhatsApp conversion." },
      { label: "Gym Owner Desktop Dashboard", description: "Centralized trial review, analytics, and member sharing." },
    ],
    resultDetail:
      "Delivered a complete interactive product prototype bridging trainer floor assessments with automated WhatsApp member conversion.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Fitness Champion",
      role: "Product Team",
      company: "Fitness Champion",
      credibilityLine: "Product & App Design · AI & Analytics",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Figma", "React", "Next.js", "AI Recommendations"],
      architectureNotes: [
        "Dual-surface product architecture tailored for mobile trainer input and desktop owner review.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#111214", layout: "product" },
  },
  {
    slug: "sola-pilates-club",
    title: "VigorX",
    outcomeTitle:
      "Mobile fitness app designed from the ground up to build consistent workout habits",
    clientLabel: "VigorX — Mobile Product UI/UX",
    featured: true,
    serviceSlug: "product-design",
    serviceName: "Product & App Design",
    industrySlug: "fitness-wellness",
    industryLabel: "Fitness & Wellness",
    tags: ["Case Study", "App UI/UX", "Figma", "Fitness"],
    role: "End-to-End Product Flows, Mobile UI/UX & Interactive Prototype",
    timeline: "3–4 weeks",
    liveUrl: "http://vigorxtest.lovable.app/",
    atAGlance: {
      client: "VigorX",
      whatWeDid: "Zero-to-one mobile product UX, habit loops, interface design, interactive prototype",
      time: "3–4 weeks",
      result: "Clean, personalized workout habit experience tailored for students and young adults",
    },
    situation:
      "VigorX is a mobile fitness app designed to support students and young adults in building consistent workout habits. The product experience needed to balance personalization with calm simplicity so beginners never feel overwhelmed.",
    decisions: [
      "Defined frictionless onboarding and daily habit check-ins to encourage streak consistency.",
      "Designed a crisp, high-contrast mobile UI system optimized for quick gym-floor logging.",
      "Validated core flows through an interactive live prototype.",
    ],
    whatWeMade: [
      { label: "User Flows & Habit Architecture", description: "Structured onboarding, daily workout plans, and progress tracking." },
      { label: "Mobile App UI System", description: "Clean component library designed in Figma." },
      { label: "Interactive Prototype", description: "Clickable prototype validating key workout and tracking journeys." },
    ],
    resultDetail:
      "Created a cohesive mobile fitness system that turns complex workout tracking into an effortless daily habit.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "VigorX",
      role: "Product Team",
      company: "VigorX",
      credibilityLine: "Product & App Design · Fitness & Wellness",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Figma", "Mobile UX", "Interactive Prototyping"],
      architectureNotes: [
        "Thumb-zone ergonomics and high-contrast visual hierarchy for active workout sessions.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#161413", layout: "mobile" },
  },
  {
    slug: "apex-recovery-lab",
    title: "Clickpic",
    outcomeTitle:
      "Queue-free campus print ordering app & vendor dashboard eliminating college print lines",
    clientLabel: "Clickpic — App UI/UX & Dashboard",
    featured: false,
    serviceSlug: "product-design",
    serviceName: "Product & App Design",
    industrySlug: "startups-saas",
    industryLabel: "Startups & SaaS",
    tags: ["Case Study", "App UI/UX", "Lovable", "Dashboard"],
    role: "Product Research, Mobile App UI/UX & Print-Shop Dashboard Design",
    timeline: "3–4 weeks",
    liveUrl: "https://www.behance.net/gallery/240796063/Clickpic-(Ongoing)-College-App-for-Print-Campus",
    atAGlance: {
      client: "Clickpic",
      whatWeDid: "Student mobile print-ordering UX, digital payment flow, shop dashboard",
      time: "3–4 weeks",
      result: "Streamlined upload-to-pickup campus print experience with zero physical waiting",
    },
    situation:
      "Clickpic began as a response to one of the most frustrating everyday problems on campus — standing in long queues just to get a simple printout. The product streamlines uploading files, configuring print specs, paying digitally, and collecting prints without waiting.",
    decisions: [
      "Simplified file upload, page-range selection, and UPI/digital checkout into under 45 seconds.",
      "Designed a live queue-status tracker and pickup confirmation code for students.",
      "Built an accompanying print-shop operator dashboard to batch and fulfill incoming jobs cleanly.",
    ],
    whatWeMade: [
      { label: "Student Mobile App UI", description: "Fast upload, print spec picker, and instant digital checkout." },
      { label: "Vendor Queue Dashboard", description: "Clear order queue and batch-print workflow for campus shops." },
    ],
    resultDetail:
      "Published as an end-to-end UX case study solving a high-frequency student workflow with clean dual-sided UI.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Clickpic",
      role: "Product Case Study",
      company: "Clickpic",
      credibilityLine: "Product & App Design · Campus Utility",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Figma", "App UI/UX", "Lovable", "Dashboard Design"],
      architectureNotes: [
        "Dual-sided workflow covering both student ordering and print-shop fulfillment.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#131314", layout: "mobile" },
  },
  {
    slug: "meridian-gear",
    title: "Metline",
    outcomeTitle:
      "Modern digital brand flagship, AI product imagery, and SEO foundations for Metline Houseware",
    clientLabel: "Metline Houseware — D2C & Product Brands",
    featured: false,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "d2c-brands",
    industryLabel: "D2C & Product Brands",
    tags: ["Web Design", "SEO Optimization", "AI Product Imagery"],
    role: "Concept to Launch Website Design, AI Product Visuals & SEO",
    timeline: "4 weeks",
    liveUrl: "https://metlinehouseware.com/",
    atAGlance: {
      client: "Metline Houseware",
      whatWeDid: "UX architecture, custom web development, AI-assisted product imagery, SEO",
      time: "4 weeks",
      result: "Elevated brand credibility and cleaner online product discovery",
    },
    situation:
      "Metline Houseware needed a modern digital presence that reflected the quality of its houseware products and made the brand easier to discover online.",
    decisions: [
      "Structured product categories for effortless browsing and wholesale/retail enquiries.",
      "Used art-directed AI product imagery to elevate catalog presentation consistently.",
      "Implemented clean on-page SEO and mobile-first responsive engineering.",
    ],
    whatWeMade: [
      { label: "Custom Brand Website", description: "Modern, clean product showcase built for fast browsing." },
      { label: "AI Product Imagery", description: "Consistent, studio-grade product visuals across categories." },
      { label: "SEO Foundation", description: "Clean metadata, semantic structure, and fast Core Web Vitals." },
    ],
    resultDetail:
      "Shipped a complete concept-to-launch digital flagship combining UX thinking, AI imagery, and SEO.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Metline Houseware",
      role: "Leadership",
      company: "Metline Houseware",
      credibilityLine: "Website Design & Build · Houseware & D2C",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Custom Web Build", "AI Product Staging", "Technical SEO"],
      architectureNotes: [
        "Optimized media assets and clean category architecture for fast discovery.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#141414", layout: "browser" },
  },
  {
    slug: "velour-roast",
    title: "Bergaria Luxury",
    outcomeTitle:
      "Complete luxury perfume product catalogue & campaign visual system with zero physical shoot",
    clientLabel: "Bergaria Luxury — AI Photoshoot & Campaign",
    featured: false,
    serviceSlug: "ai-content",
    serviceName: "AI Content",
    industrySlug: "d2c-brands",
    industryLabel: "D2C & Product Brands",
    tags: ["AI Photoshoot", "Campaign Design", "Catalogue Design"],
    role: "Art Direction, AI-Led Product Photoshoot, Campaign & Catalogue Design",
    timeline: "2–3 weeks",
    liveUrl: "https://bergarialuxury.com/",
    atAGlance: {
      client: "Bergaria Luxury",
      whatWeDid: "Full perfume catalogue, AI-assisted luxury photoshoot, campaign visual system",
      time: "2–3 weeks",
      result: "Studio-grade luxury fragrance imagery delivered entirely without a physical photoshoot",
    },
    situation:
      "Bergaria Luxury needed a complete perfume product catalogue and campaign visual system that conveyed high-end luxury perception without the cost and turnaround of a traditional physical shoot.",
    decisions: [
      "Directed lighting, glass reflections, and editorial environments to match physical luxury fragrance campaigns.",
      "Maintained strict bottle fidelity and consistent color grading across every SKU.",
      "Delivered cohesive assets formatted for web, catalogue, and paid social campaigns.",
    ],
    whatWeMade: [
      { label: "AI-Led Perfume Photoshoot", description: "Photorealistic luxury bottle scenes across distinct fragrance notes." },
      { label: "Campaign & Catalogue System", description: "Editorial layouts and ad-ready creatives locked to brand identity." },
    ],
    resultDetail:
      "Delivered a complete luxury fragrance visual library at a fraction of traditional shoot cost and timeline.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Bergaria Luxury",
      role: "Brand Team",
      company: "Bergaria Luxury",
      credibilityLine: "Content & Social · Luxury Fragrance",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["AI Art Direction", "Photoshop Compositing", "Catalogue Design"],
      architectureNotes: [
        "Brand-locked lighting and texture control ensuring realistic glass and liquid reflections.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#181412", layout: "editorial" },
  },
  {
    slug: "northline-advisory",
    title: "The Forward Org",
    outcomeTitle:
      "High-caliber AI advisory brand presence & automated lead qualification funnel",
    clientLabel: "The Forward Org — AI Advisory & Consulting",
    featured: false,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "professional-services",
    industryLabel: "Consultants & Advisory",
    tags: ["AI Advisory", "Brand Strategy", "UX Design", "React App", "Funnel Optimization"],
    role: "Brand Strategy, UX Design, React Build & Lead Qualification Funnel",
    timeline: "3–4 weeks",
    atAGlance: {
      client: "The Forward Org (Pan Seth)",
      whatWeDid: "Brand positioning, conversion website, React build, automated lead qualification funnel",
      time: "3–4 weeks",
      result: "Replaced a text-heavy, mobile-broken site with an executive-grade advisory presence",
    },
    situation:
      "Pan Seth is an AI strategy and leadership advisor holding two AI patents and a decade of enterprise experience inside Citi, PagerDuty, and NielsenIQ. Her existing site was text-heavy, mobile-broken, and platform-dependent — underselling her executive caliber.",
    decisions: [
      "Elevated positioning to immediately signal enterprise AI leadership and patent-backed credibility.",
      "Replaced walls of text with a crisp, scannable advisory narrative and clear engagement paths.",
      "Built an automated lead qualification funnel to capture high-intent executive enquiries cleanly.",
    ],
    whatWeMade: [
      { label: "Executive Brand & Web Presence", description: "High-trust React application engineered for mobile and desktop clarity." },
      { label: "Lead Qualification Funnel", description: "Structured enquiry flow pre-qualifying advisory prospects automatically." },
    ],
    resultDetail:
      "Transformed an outdated personal site into an authoritative, platform-independent AI advisory flagship.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Pan Seth",
      role: "AI Strategy & Leadership Advisor",
      company: "The Forward Org",
      credibilityLine: "Brand Strategy & Web Build · AI Advisory",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["React", "Brand Strategy", "UX Design", "Funnel Optimization"],
      architectureNotes: [
        "Mobile-first responsive layout replacing legacy platform constraints.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#131416", layout: "browser" },
    beforeAfter: {
      afterImage: "/images/projects/forward-org.png",
      afterAlt: "The Forward Org redesigned AI advisory desktop website",
      domainLabel: "theforwardorg.com",
      beforePainPoints: [
        "Text-heavy, mobile-broken layout dependent on rigid legacy templates",
        "Enterprise AI credentials and patents buried instead of anchoring authority",
        "No structured lead qualification flow for executive advisory enquiries",
      ],
    },
  },
  {
    slug: "strata-realty",
    title: "Spatial Digest",
    outcomeTitle:
      "Portfolio-driven interior design studio website built in Framer with strong SEO foundations",
    clientLabel: "Spatial Digest — Interior Design Studio",
    featured: false,
    serviceSlug: "website-design",
    serviceName: "Website Design & Build",
    industrySlug: "professional-services",
    industryLabel: "Interior & Architecture",
    tags: ["Web Design", "Framer", "SEO Optimization"],
    role: "Editorial Web Design, Framer Build & Technical SEO",
    timeline: "3 weeks",
    liveUrl: "https://www.spatialdigest.com/",
    atAGlance: {
      client: "Spatial Digest",
      whatWeDid: "Portfolio presentation website, Framer CMS build, technical SEO",
      time: "3 weeks",
      result: "Editorial showcase built to communicate studio expertise and attract high-intent clients",
    },
    situation:
      "Spatial Digest is an interior design studio needing a refined, portfolio-driven website that lets architectural spaces breathe while making it effortless for prospective clients to enquire.",
    decisions: [
      "Framed architectural photography with generous whitespace and disciplined editorial typography.",
      "Built on Framer CMS so the studio can publish new interior projects easily.",
      "Configured clean page metadata and SEO structure for organic studio discovery.",
    ],
    whatWeMade: [
      { label: "Framer Portfolio Website", description: "Calm, editorial layout putting interior work front and center." },
      { label: "CMS & SEO Setup", description: "Easy project publishing paired with clean search metadata." },
    ],
    resultDetail:
      "Launched a live Framer flagship that showcases Spatial Digest’s interior portfolio with editorial restraint.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Spatial Digest",
      role: "Founders",
      company: "Spatial Digest",
      credibilityLine: "Web Design & Framer · Interior Design",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Framer", "CMS", "SEO Optimization"],
      architectureNotes: [
        "Fast Framer build with responsive image handling and clean project collections.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#151413", layout: "editorial" },
  },
  {
    slug: "vector-ledger",
    title: "Ezinore",
    outcomeTitle:
      "Climate-tech sustainable power storage landing page & product dashboard UX redesign",
    clientLabel: "Ezinore — Climate-Tech & Energy",
    featured: false,
    serviceSlug: "product-design",
    serviceName: "Product & App Design",
    industrySlug: "startups-saas",
    industryLabel: "Startups & SaaS",
    tags: ["Web Design", "Landing Page", "Dashboard"],
    role: "UX Redesign, Conversion Landing Page & Energy Monitoring Dashboard",
    timeline: "4 weeks",
    liveUrl: "https://www.behance.net/gallery/224369929/UX-Design-Case-Study-Ezinore-Landing-Page-Dashboard",
    atAGlance: {
      client: "Ezinore",
      whatWeDid: "Marketing landing page redesign, energy product dashboard UX",
      time: "4 weeks",
      result: "Simplified complex climate-tech energy storage into a clear, conversion-ready experience",
    },
    situation:
      "Ezinore is a sustainable power storage company building advanced energy solutions for a rapidly evolving climate-tech landscape. Both their marketing site and product dashboard needed to translate technical complexity into clear buyer and operator comprehension.",
    decisions: [
      "Reframed technical storage specifications into clear outcome-led storytelling on the landing page.",
      "Redesigned the product dashboard for instant legibility of power storage, load, and savings metrics.",
    ],
    whatWeMade: [
      { label: "Conversion Landing Page", description: "Clear positioning and technical storytelling for climate-tech buyers." },
      { label: "Energy Product Dashboard", description: "Structured data visualization for real-time power storage monitoring." },
    ],
    resultDetail:
      "Delivered a cohesive end-to-end UX case study uniting marketing acquisition with daily product clarity.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Ezinore",
      role: "Product Case Study",
      company: "Ezinore",
      credibilityLine: "Landing Page & Dashboard UX · Climate-Tech",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Figma", "UX Research", "Dashboard UI", "Landing Page Design"],
      architectureNotes: [
        "Consistent visual language bridging top-of-funnel marketing with authenticated product views.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#111214", layout: "product" },
  },
  {
    slug: "atelier-monolith",
    title: "Sulipsa Choudhury",
    outcomeTitle:
      "Soft editorial personal brand & literary portfolio website for a poet and performer",
    clientLabel: "Sulipsa Choudhury — Personal Brand",
    featured: false,
    serviceSlug: "branding",
    serviceName: "Branding",
    industrySlug: "professional-services",
    industryLabel: "Personal Brand & Editorial",
    tags: ["Personal Brand", "Portfolio Website"],
    role: "Personal Brand Direction, Editorial Visual System & Portfolio Website",
    timeline: "2–3 weeks",
    liveUrl: "https://sulipsa-choudhury.kite.space/",
    atAGlance: {
      client: "Sulipsa Choudhury",
      whatWeDid: "Personal brand aesthetic, literary-journal editorial portfolio website",
      time: "2–3 weeks",
      result: "Emotionally resonant literary portfolio establishing strong artistic credibility",
    },
    situation:
      "Sulipsa Choudhury needed a personal brand website inspired by literary journals and intimate storytelling spaces rather than commercial portfolio templates — connecting visitors with her poetry, performances, and artistic voice.",
    decisions: [
      "Crafted a calm, literary-journal typographic rhythm with restrained pacing and whitespace.",
      "Organized poetry, performances, and press appearances cleanly to support both readers and event organizers.",
    ],
    whatWeMade: [
      { label: "Personal Brand Direction", description: "Soft editorial palette and expressive typographic hierarchy." },
      { label: "Editorial Portfolio Website", description: "Storytelling-first showcase for poetry, readings, and bookings." },
    ],
    resultDetail:
      "Launched a deeply personal, distinctive digital home that mirrors Sulipsa’s artistic voice and credibility.",
    clientQuote: {
      quote: "Client testimonial pending verified publication.",
      name: "Sulipsa Choudhury",
      role: "Poet & Performer",
      company: "Personal Brand",
      credibilityLine: "Personal Brand & Editorial Portfolio",
      isPlaceholder: true,
    },
    underTheHood: {
      stack: ["Brand Direction", "Editorial Web Design", "Typography Systems"],
      architectureNotes: [
        "Calm reading typography and responsive editorial layouts across mobile and desktop.",
      ],
    },
    visualTheme: { accent: "#F24E1E", surface: "#131110", layout: "editorial" },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getProjectsByService(serviceSlug: ServiceSlug): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.serviceSlug === serviceSlug);
}

export function getProjectsByIndustry(industrySlug: IndustrySlug): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.industrySlug === industrySlug);
}
