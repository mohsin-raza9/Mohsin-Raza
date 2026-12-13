import type { Metadata } from "next";
import { WorkCta } from "@/components/work/WorkCta";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { WorkHero } from "@/components/work/WorkHero";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Every project Mohsin Raza has built: web apps, machine learning tools, desktop programs and a live SEO site.",
};

/**
 * The hero and its four numbers, the category filters with the project cards, and the closing
 * call to action. The footer comes from the root layout, so it is not repeated here.
 */
export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <WorkExplorer />
      <WorkCta />
    </>
  );
}
