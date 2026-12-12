import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutEducation } from "@/components/about/AboutEducation";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutJourney } from "@/components/about/AboutJourney";
import { AboutProcess } from "@/components/about/AboutProcess";
import { AboutProjects } from "@/components/about/AboutProjects";
import { AboutTools } from "@/components/about/AboutTools";
import { AboutWebsites } from "@/components/about/AboutWebsites";
import { AboutWhy } from "@/components/about/AboutWhy";

/**
 * Every section of the page is built, but it stays hidden from search until it
 * is approved (then remove the flag here and add it to sitemap.ts).
 */
export const metadata: Metadata = {
  title: "About",
  description:
    "Mohsin Raza is a Full-Stack & AI Developer and Software Engineering student who builds modern websites, web applications and intelligent solutions.",
  robots: { index: false, follow: true },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutJourney />
      <AboutProcess />
      <AboutProjects />
      <AboutWebsites />
      <AboutWhy />
      <AboutTools />
      <AboutEducation />
      <AboutCta />
    </>
  );
}
