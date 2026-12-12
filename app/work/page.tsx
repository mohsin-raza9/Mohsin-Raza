import type { Metadata } from "next";
import { WorkHero } from "@/components/work/WorkHero";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Every project Mohsin Raza has built: web apps, machine learning tools, desktop programs and a live SEO site.",
};

/** Step 1 of the Work page: the hero. The project grid is added in the next step. */
export default function WorkPage() {
  return <WorkHero />;
}
