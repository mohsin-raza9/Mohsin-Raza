import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutJourney } from "@/components/about/AboutJourney";
import { AboutProcess } from "@/components/about/AboutProcess";
import { AboutProjects } from "@/components/about/AboutProjects";

/**
 * Hero, introduction, development journey, process and featured projects exist so far, so the page stays
 * hidden from search until the rest is built (then remove the flag here and in
 * sitemap.ts).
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
    </>
  );
}
