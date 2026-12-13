import type { Metadata } from "next";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseStudiesProjects } from "@/components/case-studies/CaseStudiesProjects";

export const metadata: Metadata = { title: "Case studies" };

/**
 * The Case studies page: the opening, then the category filters with the case-study cards. The
 * detail pages come later; until then no card links anywhere. The footer comes from the root layout.
 */
export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesProjects />
    </>
  );
}
