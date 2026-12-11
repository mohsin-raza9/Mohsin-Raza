import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

/** Holding page: hidden from search until the real page is built (also remove the flag from sitemap.ts). */
export const metadata: Metadata = { title: "Work", robots: { index: false, follow: true } };

export default function WorkPage() {
  return <PageStub title="Work" note="Selected projects are added in a later phase." />;
}
