import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PauseOffscreen } from "@/components/motion/PauseOffscreen";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

/* Geist, cut down to Latin and weights 400 to 800 (scripts/build-assets.py) */
const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "400 800",
  variable: "--font-geist-sans",
  display: "swap",
});

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  authors: [{ name: site.name }],
  openGraph: { title, description: site.description, type: "website", siteName: site.name, url: "./", locale: "en" },
  twitter: { card: "summary_large_image", title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth">
      <body id="top">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;translate:none!important;scale:none!important;rotate:none!important;filter:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-button focus:bg-ink focus:px-4 focus:py-2.5 focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <PauseOffscreen />
        </MotionProvider>
      </body>
    </html>
  );
}
