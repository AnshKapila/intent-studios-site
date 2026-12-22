export type ResourceCategory =
  | "all"
  | "websites"
  | "branding"
  | "product"
  | "ai-content";

export interface ResourceItem {
  id: string;
  title: string;
  category: Exclude<ResourceCategory, "all">;
  categoryLabel: string;
  format: string;
  summary: string;
  takeaways: string[];
  /** Optional external URL (Notion, PDF, Figma, Drive, YouTube). When omitted, displays as "Dropping Soon" or opens enquiry. */
  href?: string;
  status: "available" | "coming-soon";
}

export const RESOURCE_CATEGORIES: { slug: ResourceCategory; label: string }[] = [
  { slug: "all", label: "All resources" },
  { slug: "websites", label: "Websites & Conversion" },
  { slug: "branding", label: "Branding" },
  { slug: "product", label: "Product UX" },
  { slug: "ai-content", label: "AI Content" },
];

/**
 * Modular Resources Library — add new brand guides, tear-downs, checklists,
 * and content playbooks here over time.
 */
export const RESOURCES: ResourceItem[] = [
  {
    id: "website-conversion-checklist",
    title: "The 15-Point Conversion Website Checklist",
    category: "websites",
    categoryLabel: "Websites & Conversion",
    format: "Checklist · Playbook",
    summary:
      "The exact above-the-fold, trust-signal, mobile speed, and enquiry-flow audit we run before redesigning any D2C or service website.",
    takeaways: [
      "Above-the-fold clarity test (3-second rule)",
      "Mobile thumb-zone CTA & WhatsApp placement",
      "Proof proximity & objection handling",
    ],
    status: "coming-soon",
  },
  {
    id: "d2c-pdp-blueprint",
    title: "High-Converting D2C Product Page Architecture",
    category: "websites",
    categoryLabel: "Websites & Conversion",
    format: "Teardown · Figma Guide",
    summary:
      "How Indian D2C brands move past Instagram-only sales with structured product pages, ingredient transparency, and frictionless checkout.",
    takeaways: [
      "Hero gallery & benefit-first hierarchy",
      "Bundle & ritual upsell framing",
      "Technical SEO & AI search schema basics",
    ],
    status: "coming-soon",
  },
  {
    id: "brand-positioning-brief",
    title: "Brand Positioning & Visual Direction Starter Brief",
    category: "branding",
    categoryLabel: "Branding",
    format: "Template · Worksheet",
    summary:
      "A practical one-page brief to align founders on audience, visual tone, typography, and packaging direction before hiring a studio.",
    takeaways: [
      "Category contrast & differentiation matrix",
      "Visual references without generic moodboards",
      "Deliverables checklist across web, print & packaging",
    ],
    status: "coming-soon",
  },
  {
    id: "ai-content-hooks-library",
    title: "AI Video Ads & Short-Form Hook Frameworks",
    category: "ai-content",
    categoryLabel: "AI Content",
    format: "Content Guide · Examples",
    summary:
      "Proven opening 3-second visual hooks, pacing structures, and art-direction prompts for AI UGC ads, product loops, and founder reels.",
    takeaways: [
      "Avoiding synthetic-looking AI visuals",
      "Visual-first hook formulas for Instagram & YouTube",
      "Consistent brand lighting across AI shoots",
    ],
    status: "coming-soon",
  },
  {
    id: "mvp-ux-flow-kit",
    title: "Founder’s Guide to Scoping an App or Dashboard MVP",
    category: "product",
    categoryLabel: "Product UX",
    format: "Guide · Scope Map",
    summary:
      "How to cut feature bloat, map core user flows, and hand developers clean Figma prototypes without burning months in endless revisions.",
    takeaways: [
      "Core loop vs. nice-to-have feature triage",
      "Role-based dashboard architecture",
      "Developer-ready component handoff standards",
    ],
    status: "coming-soon",
  },
  {
    id: "content-engine-system",
    title: "Building a Founder Content Engine Across Social",
    category: "ai-content",
    categoryLabel: "AI Content",
    format: "Playbook · Workflow",
    summary:
      "A repeatable weekly workflow turning client work, design teardowns, and founder insights into consistent LinkedIn and Instagram authority.",
    takeaways: [
      "1 pillar breakdown → 5 platform-native pieces",
      "Carousels, talking-head motion & short series",
      "Connecting content attention back to your offer",
    ],
    status: "coming-soon",
  },
];
