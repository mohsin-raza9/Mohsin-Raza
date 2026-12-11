import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";
import { site } from "@/data/site";

/** Holding page: hidden from search until the real page is built (also remove the flag from sitemap.ts). */
export const metadata: Metadata = { title: "Contact", robots: { index: false, follow: true } };

export default function ContactPage() {
  return <PageStub title="Let's talk" note={`The contact page is built in a later phase. Until then, write to ${site.email}.`} />;
}
