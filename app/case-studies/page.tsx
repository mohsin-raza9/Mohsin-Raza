import type { Metadata } from "next";
import { CaseStudiesCta } from "@/components/case-studies/CaseStudiesCta";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseStudiesProjects } from "@/components/case-studies/CaseStudiesProjects";

export const metadata: Metadata = { title: "Case studies" };

/**
 * The Case studies page: the opening, the category filters with the case-study cards, and the
 * closing call to action. The detail pages come later; until then no card links anywhere. The
 * footer comes from the root layout, so it is not repeated here.
 */
export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesProjects />
      <CaseStudiesCta />
    </>
  );
}
