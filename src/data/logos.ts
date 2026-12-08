export interface ClientLogoItem {
  id: string;
  name: string;
  /** Short pill text shown on hover describing what Intent Studios built for this brand */
  servicePill: string;
  /** Brand color revealed on hover (colorless monochrome at rest) */
  accentColor: string;
  /** Path to real official client logo in /public/images/logos/... */
  logoSrc?: string;
  /** When true, displays the brand name text beside the logo icon (for icon-only marks) */
  showNameBesideIcon?: boolean;
  /** When true, inverts white-ink transparent logos on light mode so they remain crisp on #FFFFFF */
  invertOnLight?: boolean;
  /** Optional custom height class for stacked or wide logos */
  logoHeightClass?: string;
  mark: "bar" | "leaf" | "pulse" | "arch" | "spark" | "ring" | "grid" | "peak" | "wave" | "frame" | "prism" | "dot";
}

export const LOGO_ROW_ONE: ClientLogoItem[] = [
  {
    id: "furrytail",
    name: "Furrytail",
    servicePill: "D2C Storefront & UX",
    accentColor: "#5C6B57",
    logoSrc: "/images/logos/furrytail.webp",
    invertOnLight: true,
    logoHeightClass: "h-[36px]",
    mark: "leaf",
  },
  {
    id: "eqologiq",
    name: "Eqologiq",
    servicePill: "Headless E-Commerce",
    accentColor: "#2E6F5E",
    logoSrc: "/images/logos/eqologiq.png",
    showNameBesideIcon: true,
    invertOnLight: true,
    logoHeightClass: "h-[26px]",
    mark: "leaf",
  },
  {
    id: "the-roadsides",
    name: "The Roadsides",
    servicePill: "NGO Web Platform",
    accentColor: "#7FA91B",
    logoSrc: "/images/logos/theroadsides.png",
    showNameBesideIcon: true,
    logoHeightClass: "h-[34px] rounded-full",
    mark: "spark",
  },
  {
    id: "forward-org",
    name: "The Forward Org",
    servicePill: "Brand & Lead Funnel",
    accentColor: "#B48B3E",
    logoSrc: "/images/logos/forward-org.png",
    invertOnLight: true,
    logoHeightClass: "h-[32px]",
    mark: "arch",
  },
  {
    id: "metline",
    name: "Metline",
    servicePill: "Website & AI Visuals",
    accentColor: "#F24E1E",
    logoSrc: "/images/logos/metline.png",
    showNameBesideIcon: true,
    logoHeightClass: "h-[28px]",
    mark: "bar",
  },
  {
    id: "petara",
    name: "Petara",
    servicePill: "Brand Partner",
    accentColor: "#8C6D46",
    logoSrc: "/images/logos/petara.png",
    invertOnLight: true,
    logoHeightClass: "h-[26px]",
    mark: "ring",
  },
];

export const LOGO_ROW_TWO: ClientLogoItem[] = [
  {
    id: "fityard",
    name: "FitYard",
    servicePill: "Brand Site & Local SEO",
    accentColor: "#DC2626",
    logoSrc: "/images/logos/fityard.png",
    invertOnLight: true,
    logoHeightClass: "h-[38px]",
    mark: "peak",
  },
  {
    id: "bergaria",
    name: "Bergaria Luxury",
    servicePill: "AI Campaign & Catalog",
    accentColor: "#C8A95E",
    logoSrc: "/images/logos/bergaria.png",
    logoHeightClass: "h-[42px]",
    mark: "prism",
  },
  {
    id: "ezinore",
    name: "Ezinore",
    servicePill: "Landing & Dashboard UX",
    accentColor: "#EAB308",
    logoSrc: "/images/logos/ezinore.png",
    invertOnLight: true,
    logoHeightClass: "h-[30px]",
    mark: "grid",
  },
  {
    id: "spatial-digest",
    name: "Spatial Digest",
    servicePill: "Framer Portfolio & SEO",
    accentColor: "#111111",
    logoSrc: "/images/logos/spatial-digest.png",
    invertOnLight: true,
    logoHeightClass: "h-[34px]",
    mark: "frame",
  },
  {
    id: "clickpic",
    name: "Clickpic",
    servicePill: "Mobile App & Dashboard",
    accentColor: "#F24E1E",
    mark: "pulse",
  },
  {
    id: "vigorx",
    name: "VigorX",
    servicePill: "Fitness App UI/UX",
    accentColor: "#059669",
    mark: "wave",
  },
];
