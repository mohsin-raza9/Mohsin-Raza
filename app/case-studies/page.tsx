import type { Metadata } from "next";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";

export const metadata: Metadata = { title: "Case studies" };

/**
 * The Case studies page. For now it holds the opening only; the filters and the project cards
 * are added next, and the detail pages after that. The footer comes from the root layout.
 */
export default function CaseStudiesPage() {
  return <CaseStudiesHero />;
}
