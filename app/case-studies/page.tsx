import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

/** Holding page until the real Case studies page is built. */
export const metadata: Metadata = { title: "Case studies" };

export default function CaseStudiesPage() {
  return <PageStub title="Case studies" note="In-depth case studies are added in a later phase." />;
}
