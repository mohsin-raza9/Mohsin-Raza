import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

/** Holding page: hidden from search until the real page is built (also remove the flag from sitemap.ts). */
export const metadata: Metadata = { title: "About", robots: { index: false, follow: true } };

export default function AboutPage() {
  return <PageStub title="About" note="The About page is built in a later phase." />;
}
