import type { Metadata } from "next";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { WorkHero } from "@/components/work/WorkHero";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Every project Mohsin Raza has built: web apps, machine learning tools, desktop programs and a live SEO site.",
};

/**
 * Step 1: the hero and its four numbers. Step 2: the category filters and the list they work on.
 * The full project cards replace the list in the next step.
 */
export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <WorkExplorer />
    </>
  );
}
