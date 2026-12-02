import type { ServiceSlug } from "./services";

export type ToolIconKey =
  | "shopify"
  | "framer"
  | "figma"
  | "nextjs"
  | "webflow"
  | "react"
  | "vercel"
  | "tailwind"
  | "linear"
  | "typescript"
  | "storybook"
  | "notion"
  | "maze"
  | "illustrator"
  | "indesign"
  | "photoshop"
  | "aftereffects"
  | "typography"
  | "guidelines"
  | "packaging"
  | "premiere"
  | "midjourney"
  | "runway"
  | "lightroom"
  | "davinci";

export interface ServiceToolLogo {
  id: string;
  /** Word label shown beside (or instead of) the icon */
  label?: string;
  /** Built-in vector mark key */
  icon?: ToolIconKey;
  /** Optional custom SVG/PNG asset path in /public/images/logos/... */
  logoSrc?: string;
  /**
   * Controls what renders for this item:
   * - "both" (default): icon + word
   * - "icon": icon mark only
   * - "word": typographic wordmark only
   */
  display?: "both" | "icon" | "word";
  /** Short pill text shown in the floating glossy tooltip above on hover */
  tooltip: string;
  /** Brand color revealed on hover (monochrome grayscale at rest) */
  accentColor: string;
}

export const SERVICE_TOOL_LOGOS: Record<ServiceSlug, ServiceToolLogo[]> = {
  "website-design": [
    {
      id: "web-shopify",
      label: "Shopify",
      icon: "shopify",
      display: "both",
      tooltip: "E-commerce Storefronts",
      accentColor: "#95BF47",
    },
    {
      id: "web-framer",
      label: "Framer",
      icon: "framer",
      display: "both",
      tooltip: "Interactive Web Builds",
      accentColor: "#0055FF",
    },
    {
      id: "web-figma",
      label: "Figma",
      icon: "figma",
      display: "both",
      tooltip: "UI & Design Systems",
      accentColor: "#F24E1E",
    },
    {
      id: "web-nextjs",
      label: "Next.js",
      icon: "nextjs",
      display: "both",
      tooltip: "Full-Stack Performance",
      accentColor: "#F24E1E",
    },
    {
      id: "web-webflow",
      label: "Webflow",
      icon: "webflow",
      display: "both",
      tooltip: "Visual CMS Builds",
      accentColor: "#146EF5",
    },
    {
      id: "web-react",
      label: "React",
      icon: "react",
      display: "both",
      tooltip: "Component Architecture",
      accentColor: "#087EA4",
    },
    {
      id: "web-tailwind",
      label: "Tailwind",
      icon: "tailwind",
      display: "both",
      tooltip: "Tokenized Styling",
      accentColor: "#06B6D4",
    },
    {
      id: "web-vercel",
      label: "Vercel",
      icon: "vercel",
      display: "both",
      tooltip: "Edge Deployment",
      accentColor: "#F24E1E",
    },
  ],
  "product-design": [
    {
      id: "prod-figma",
      label: "Figma",
      icon: "figma",
      display: "both",
      tooltip: "Prototypes & Systems",
      accentColor: "#F24E1E",
    },
    {
      id: "prod-linear",
      label: "Linear",
      icon: "linear",
      display: "both",
      tooltip: "Product Workflows",
      accentColor: "#5E6AD2",
    },
    {
      id: "prod-react",
      label: "React",
      icon: "react",
      display: "both",
      tooltip: "Production Frontend",
      accentColor: "#087EA4",
    },
    {
      id: "prod-typescript",
      label: "TypeScript",
      icon: "typescript",
      display: "both",
      tooltip: "Typed Components",
      accentColor: "#3178C6",
    },
    {
      id: "prod-framer",
      label: "Framer",
      icon: "framer",
      display: "both",
      tooltip: "Motion Prototypes",
      accentColor: "#0055FF",
    },
    {
      id: "prod-storybook",
      label: "Storybook",
      icon: "storybook",
      display: "both",
      tooltip: "Component Library",
      accentColor: "#FF4785",
    },
    {
      id: "prod-notion",
      label: "Notion",
      icon: "notion",
      display: "both",
      tooltip: "UX Specs & Flows",
      accentColor: "#F24E1E",
    },
    {
      id: "prod-maze",
      label: "Maze",
      icon: "maze",
      display: "both",
      tooltip: "Usability Testing",
      accentColor: "#2563EB",
    },
  ],
  "brand-identity": [
    {
      id: "brand-illustrator",
      label: "Illustrator",
      icon: "illustrator",
      display: "both",
      tooltip: "Vector Marks & Logos",
      accentColor: "#FF9A00",
    },
    {
      id: "brand-figma",
      label: "Figma",
      icon: "figma",
      display: "both",
      tooltip: "Digital Brand Systems",
      accentColor: "#F24E1E",
    },
    {
      id: "brand-indesign",
      label: "InDesign",
      icon: "indesign",
      display: "both",
      tooltip: "Brand Guidelines",
      accentColor: "#FF3366",
    },
    {
      id: "brand-photoshop",
      label: "Photoshop",
      icon: "photoshop",
      display: "both",
      tooltip: "Mockups & Direction",
      accentColor: "#31A8FF",
    },
    {
      id: "brand-aftereffects",
      label: "After Effects",
      icon: "aftereffects",
      display: "both",
      tooltip: "Identity in Motion",
      accentColor: "#9999FF",
    },
    {
      id: "brand-typography",
      label: "Typography",
      icon: "typography",
      display: "both",
      tooltip: "Editorial Type Scales",
      accentColor: "#F24E1E",
    },
    {
      id: "brand-packaging",
      label: "Packaging",
      icon: "packaging",
      display: "both",
      tooltip: "Print & Tactile Specs",
      accentColor: "#D97706",
    },
    {
      id: "brand-guidelines",
      label: "Brand Systems",
      icon: "guidelines",
      display: "both",
      tooltip: "Living Visual Rules",
      accentColor: "#10B981",
    },
  ],
  "content-social": [
    {
      id: "content-photoshop",
      label: "Photoshop",
      icon: "photoshop",
      display: "both",
      tooltip: "Retouch & Compositing",
      accentColor: "#31A8FF",
    },
    {
      id: "content-aftereffects",
      label: "After Effects",
      icon: "aftereffects",
      display: "both",
      tooltip: "Motion & Reel Systems",
      accentColor: "#9999FF",
    },
    {
      id: "content-premiere",
      label: "Premiere Pro",
      icon: "premiere",
      display: "both",
      tooltip: "Editorial Cuts",
      accentColor: "#9999FF",
    },
    {
      id: "content-figma",
      label: "Figma",
      icon: "figma",
      display: "both",
      tooltip: "Social Templates",
      accentColor: "#F24E1E",
    },
    {
      id: "content-midjourney",
      label: "Midjourney",
      icon: "midjourney",
      display: "both",
      tooltip: "AI-Led Product Shoots",
      accentColor: "#F24E1E",
    },
    {
      id: "content-runway",
      label: "Runway",
      icon: "runway",
      display: "both",
      tooltip: "Generative Motion",
      accentColor: "#10B981",
    },
    {
      id: "content-lightroom",
      label: "Lightroom",
      icon: "lightroom",
      display: "both",
      tooltip: "Color Consistency",
      accentColor: "#31A8FF",
    },
    {
      id: "content-davinci",
      label: "DaVinci",
      icon: "davinci",
      display: "both",
      tooltip: "Cinema Color Grading",
      accentColor: "#F59E0B",
    },
  ],
};
