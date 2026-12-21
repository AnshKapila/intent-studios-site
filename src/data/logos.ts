export interface ClientLogoItem {
  id: string;
  name: string;
  /** Short pill text shown on hover describing what Intent Studios built for this brand */
  servicePill: string;
  /** Destination project case study URL when clicking the logo */
  href: string;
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
    href: "/work/furrytail/",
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
    href: "/work/kora-botanicals/",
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
    href: "/work/the-roadsides/",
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
    href: "/work/northline-advisory/",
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
    href: "/work/meridian-gear/",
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
    href: "/work/",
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
    href: "/work/ironform-athletics/",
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
    href: "/work/velour-roast/",
    accentColor: "#C8A95E",
    logoSrc: "/images/logos/bergaria.png",
    logoHeightClass: "h-[42px]",
    mark: "prism",
  },
  {
    id: "ezinore",
    name: "Ezinore",
    servicePill: "Landing & Dashboard UX",
    href: "/work/vector-ledger/",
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
    href: "/work/strata-realty/",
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
    href: "/work/apex-recovery-lab/",
    accentColor: "#F24E1E",
    mark: "pulse",
  },
  {
    id: "vigorx",
    name: "VigorX",
    servicePill: "Fitness App UI/UX",
    href: "/work/sola-pilates-club/",
    accentColor: "#059669",
    mark: "wave",
  },
];
