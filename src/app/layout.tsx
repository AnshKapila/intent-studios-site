import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const terminaTest = localFont({
  src: [
    { path: "./fonts/termina-test/TerminaTest-Thin.otf", weight: "100", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-ExtraLight.otf", weight: "200", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Demi.otf", weight: "600", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Heavy.otf", weight: "800", style: "normal" },
    { path: "./fonts/termina-test/TerminaTest-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-termina",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Intent Studios — AI-Powered Creative & Digital Product Studio",
    template: "%s | Intent Studios",
  },
  description:
    "Intent Studios designs and builds conversion-focused websites, digital products, brand identities, and art-directed AI content for startups and growing businesses.",
  openGraph: {
    type: "website",
    siteName: "Intent Studios",
    title: "Intent Studios — We design for conversion, not just for looks.",
    description:
      "AI-powered creative and digital product studio helping startups, D2C brands, fitness studios, and service businesses build credible digital experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Intent Studios — We design for conversion, not just for looks.",
    description:
      "Websites, digital products, brand identity systems, and studio-grade content built for conversion.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      style={{ colorScheme: "light" }}
      className={`${inter.variable} ${terminaTest.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111111] antialiased selection:bg-[#F24E1E] selection:text-white">
        <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
