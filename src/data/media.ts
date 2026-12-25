import type { ServiceSlug } from "./services";

export interface LocalPhotoAsset {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
  source: "library-057" | "stand-in" | "user-provided";
  subject: string;
}

export const PHOTOS: Record<string, LocalPhotoAsset> = {
  fitnessGym: {
    src: "/images/photo-f116285786.webp",
    srcSet: "/images/photo-f116285786-500.webp 500w, /images/photo-f116285786-960.webp 960w, /images/photo-f116285786.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Strength athlete preparing a barbell lift inside a performance training gym",
    objectPosition: "50% 35%",
    source: "stand-in",
    subject: "fitness-wellness",
  },
  cosmeticBottle: {
    src: "/images/photo-f64704361.webp",
    srcSet: "/images/photo-f64704361-500.webp 500w, /images/photo-f64704361-960.webp 960w, /images/photo-f64704361.webp 1280w",
    width: 1280,
    height: 962,
    alt: "Amber glass botanical oil bottle casting warm light reflections across a clean surface",
    objectPosition: "50% 50%",
    source: "stand-in",
    subject: "d2c-product",
  },
  darkLightTunnel: {
    src: "/images/photo-c734.webp",
    srcSet: "/images/photo-c734-500.webp 500w, /images/photo-c734-960.webp 960w, /images/photo-c734.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Receding architectural light rings receding through a dark geometric tunnel",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "digital-product",
  },
  studioNotebook: {
    src: "/images/photo-d183.webp",
    srcSet: "/images/photo-d183-500.webp 500w, /images/photo-d183-960.webp 960w, /images/photo-d183.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Open blank studio notebook and drafting pencil resting on a dark timber desk",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "website-strategy",
  },
  paperEdgesDark: {
    src: "/images/photo-c826.webp",
    srcSet: "/images/photo-c826-500.webp 500w, /images/photo-c826-960.webp 960w, /images/photo-c826.webp 1280w",
    width: 1280,
    height: 962,
    alt: "Sculptural curved paper edges rising out of deep shadow with crisp rim light",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "brand-identity",
  },
  coffeePourWarm: {
    src: "/images/photo-m61713103.webp",
    srcSet: "/images/photo-m61713103-500.webp 500w, /images/photo-m61713103-960.webp 960w, /images/photo-m61713103.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Pour-over coffee dripping into a glass carafe in warm low studio light",
    objectPosition: "58% 45%",
    source: "library-057",
    subject: "editorial-content",
  },
  videoProduction: {
    src: "/images/content-social-video-production.png",
    srcSet: "/images/content-social-video-production.png 1365w",
    width: 1365,
    height: 768,
    alt: "Video creator workspace with a laptop editor, storyboard, camera, and phone preview",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "content-social",
  },
  shortFormSeries: {
    src: "/images/ai-short-form-series-production.png",
    srcSet: "/images/ai-short-form-series-production.png 1024w",
    width: 1024,
    height: 768,
    alt: "AI video series production workspace with a storyboard, video edit, and vertical phone preview",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "ai-short-form-series",
  },
  socialMediaContent: {
    src: "/images/social-media-content-production.png",
    srcSet: "/images/social-media-content-production.png 1364w",
    width: 1364,
    height: 768,
    alt: "Social media content planning workspace with an Instagram profile, content calendar, laptop, and phone",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "social-media-content",
  },
  talkingHeadVideo: {
    src: "/images/ai-talking-head-video-production.png",
    srcSet: "/images/ai-talking-head-video-production.png 1668w",
    width: 1668,
    height: 768,
    alt: "AI talking-head video workspace with a presenter preview on laptop and phone",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "ai-talking-head-video",
  },
  facelessContent: {
    src: "/images/ai-faceless-content-production.png",
    srcSet: "/images/ai-faceless-content-production.png 1363w",
    width: 1363,
    height: 768,
    alt: "Faceless creator's cozy studio desk with an illustrated video edit, storyboard, and phone previews",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "ai-faceless-content",
  },
  productVisualsStudio: {
    src: "/images/ai-product-visuals-ad-studio.png",
    srcSet: "/images/ai-product-visuals-ad-studio.png 1365w",
    width: 1365,
    height: 768,
    alt: "AI perfume ad studio with a fragrance bottle campaign on laptop, phone, and tablet previews",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "ai-product-visuals",
  },
  brandIdentityStudio: {
    src: "/images/brand-identity-studio-workspace.png",
    srcSet: "/images/brand-identity-studio-workspace.png 1365w",
    width: 1365,
    height: 768,
    alt: "Warm green brand identity workspace with a visual system displayed across laptop, packaging, and print",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "brand-identity",
  },
  packagingDesignStudio: {
    src: "/images/packaging-design-skincare-workspace.png",
    srcSet: "/images/packaging-design-skincare-workspace.png 1365w",
    width: 1365,
    height: 768,
    alt: "Natural skincare packaging design workspace with product boxes, brand layouts, and color palette",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "packaging-design",
  },
  printCollateralWellness: {
    src: "/images/print-collateral-wellness-branding.png",
    srcSet: "/images/print-collateral-wellness-branding.png 1365w",
    width: 1365,
    height: 768,
    alt: "Jivana wellness brand brochure and product catalog with coordinated print collateral",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "print-collateral-design",
  },
  pitchDeckWellness: {
    src: "/images/pitch-deck-wellness-workspace.png",
    srcSet: "/images/pitch-deck-wellness-workspace.png 1151w",
    width: 1151,
    height: 768,
    alt: "TerraViva wellness investor pitch deck presented on a laptop beside printed slides",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "pitch-deck-design",
  },
  mvpStartupDesign: {
    src: "/images/mvp-startup-product-design-user-flow.png",
    srcSet: "/images/mvp-startup-product-design-user-flow.png 1365w",
    width: 1365,
    height: 768,
    alt: "TerraViva wellness app design workspace showing interface screens, a phone prototype, and user flows",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "mvp-product-design",
  },
  webAppDashboard: {
    src: "/images/web-app-dashboard-terraviva.png",
    srcSet: "/images/web-app-dashboard-terraviva.png 1151w",
    width: 1151,
    height: 768,
    alt: "TerraViva wellness commerce dashboard with revenue metrics and product analytics on a laptop",
    objectPosition: "50% 50%",
    source: "user-provided",
    subject: "web-app-dashboard-design",
  },
  sunlitLamp: {
    src: "/images/photo-d88.webp",
    srcSet: "/images/photo-d88-500.webp 500w, /images/photo-d88-960.webp 960w, /images/photo-d88.webp 1280w",
    width: 1280,
    height: 1753,
    alt: "Minimal ceramic studio lamp casting architectural afternoon shadows across a matte wall",
    objectPosition: "50% 45%",
    source: "library-057",
    subject: "studio-craft",
  },
  stackedBooks: {
    src: "/images/photo-c877.webp",
    srcSet: "/images/photo-c877-500.webp 500w, /images/photo-c877-960.webp 960w, /images/photo-c877.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Close-up of editorial design volumes stacked with crisp paper edges",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "editorial-systems",
  },
  scatteredCard: {
    src: "/images/photo-c823.webp",
    srcSet: "/images/photo-c823-500.webp 500w, /images/photo-c823-960.webp 960w, /images/photo-c823.webp 1280w",
    width: 1280,
    height: 1829,
    alt: "Layered architectural card stocks arranged with crisp geometric shadow lines",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "material-system",
  },
};

export const PROJECT_PHOTOS: Record<string, LocalPhotoAsset> = {
  furrytail: {
    src: "/images/projects/furrytail.png",
    srcSet: "/images/projects/furrytail.png 1280w",
    width: 1280,
    height: 853,
    alt: "Furrytail D2C pet care editorial storefront and ingredient transparency web design",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "furrytail",
  },
  "the-roadsides": {
    src: "/images/projects/theroadsides.png",
    srcSet: "/images/projects/theroadsides.png 1280w",
    width: 1280,
    height: 853,
    alt: "The Roadsides environmental non-profit web platform and civic initiative site",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "the-roadsides",
  },
  "ansh-kapila-anchoring": {
    src: "/images/projects/ansh-anchoring.png",
    srcSet: "/images/projects/ansh-anchoring.png 1280w",
    width: 1280,
    height: 853,
    alt: "Ansh Kapila model and anchor editorial portfolio and digital media kit",
    objectPosition: "50% 45%",
    source: "library-057",
    subject: "ansh-kapila-anchoring",
  },
  "ironform-athletics": {
    src: "/images/projects/fityard.webp",
    srcSet: "/images/projects/fityard.webp 1280w",
    width: 1280,
    height: 853,
    alt: "FitYard community fitness center brand website and AI-enhanced photography",
    objectPosition: "50% 45%",
    source: "library-057",
    subject: "fityard",
  },
  "kora-botanicals": {
    src: "/images/projects/eqologiq.jpg",
    srcSet: "/images/projects/eqologiq.jpg 1280w",
    width: 1280,
    height: 853,
    alt: "Eqologiq plastic-free D2C headless Next.js e-commerce storefront",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "eqologiq",
  },
  "pulseflow-os": {
    src: "/images/projects/fitness-champion.png",
    srcSet: "/images/projects/fitness-champion.png 1280w",
    width: 1280,
    height: 853,
    alt: "Fitness Champion mobile assessment app and AI report card dashboard",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "fitness-champion",
  },
  "sola-pilates-club": {
    src: "/images/projects/vigorx.webp",
    srcSet: "/images/projects/vigorx.webp 1280w",
    width: 1280,
    height: 853,
    alt: "VigorX mobile fitness habit-building app UI/UX design",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "vigorx",
  },
  "apex-recovery-lab": {
    src: "/images/projects/clickpic.webp",
    srcSet: "/images/projects/clickpic.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Clickpic campus print ordering app and queue-free dashboard UI",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "clickpic",
  },
  "meridian-gear": {
    src: "/images/projects/metline.webp",
    srcSet: "/images/projects/metline.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Metline Houseware digital brand website and AI product imagery",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "metline",
  },
  "velour-roast": {
    src: "/images/projects/bergaria.jpg",
    srcSet: "/images/projects/bergaria.jpg 1280w",
    width: 1280,
    height: 853,
    alt: "Bergaria Luxury perfume AI photoshoot campaign and catalogue visual system",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "bergaria-luxury",
  },
  "northline-advisory": {
    src: "/images/projects/forward-org.png",
    srcSet: "/images/projects/forward-org.png 1280w",
    width: 1280,
    height: 853,
    alt: "The Forward Org AI advisory brand presence and lead qualification funnel",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "the-forward-org",
  },
  "strata-realty": {
    src: "/images/projects/spatial-digest.webp",
    srcSet: "/images/projects/spatial-digest.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Spatial Digest interior design studio portfolio built in Framer",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "spatial-digest",
  },
  "vector-ledger": {
    src: "/images/projects/ezinore.webp",
    srcSet: "/images/projects/ezinore.webp 1280w",
    width: 1280,
    height: 853,
    alt: "Ezinore sustainable energy landing page and product dashboard redesign",
    objectPosition: "50% 50%",
    source: "library-057",
    subject: "ezinore",
  },
  "atelier-monolith": {
    src: "/images/projects/sulipsa.png",
    srcSet: "/images/projects/sulipsa.png 1280w",
    width: 1280,
    height: 853,
    alt: "Sulipsa Choudhury editorial personal brand and literary portfolio website",
    objectPosition: "50% 45%",
    source: "library-057",
    subject: "sulipsa-choudhury",
  },
};

export const SERVICE_PHOTOS: Record<ServiceSlug, LocalPhotoAsset> = {
  "website-design": PHOTOS.studioNotebook,
  "product-design": PHOTOS.darkLightTunnel,
  branding: PHOTOS.paperEdgesDark,
  "ai-content": PHOTOS.videoProduction,
};

const SERVICE_GALLERY_PHOTOS: Record<ServiceSlug, LocalPhotoAsset[]> = {
  "website-design": [PHOTOS.studioNotebook, PHOTOS.stackedBooks, PHOTOS.scatteredCard],
  "product-design": [PHOTOS.darkLightTunnel, PHOTOS.scatteredCard, PHOTOS.stackedBooks],
  branding: [PHOTOS.paperEdgesDark, PHOTOS.sunlitLamp, PHOTOS.stackedBooks],
  "ai-content": [PHOTOS.coffeePourWarm, PHOTOS.cosmeticBottle, PHOTOS.paperEdgesDark],
};

export function getProjectPhoto(slug: string): LocalPhotoAsset {
  return PROJECT_PHOTOS[slug] ?? PHOTOS.studioNotebook;
}

export function getProjectGalleryPhotos(
  slug: string,
  serviceSlug: ServiceSlug
): [LocalPhotoAsset, LocalPhotoAsset, LocalPhotoAsset] {
  const heroSrc = getProjectPhoto(slug).src;
  const preferredPhotos = SERVICE_GALLERY_PHOTOS[serviceSlug].filter(
    (photo) => photo.src !== heroSrc
  );
  const remainingPhotos = Object.values(PHOTOS).filter(
    (photo) =>
      photo.src !== heroSrc &&
      !preferredPhotos.some((preferredPhoto) => preferredPhoto.src === photo.src)
  );
  const galleryPhotos = [...preferredPhotos, ...remainingPhotos];

  return [
    galleryPhotos[0],
    galleryPhotos[1],
    galleryPhotos[2],
  ];
}
