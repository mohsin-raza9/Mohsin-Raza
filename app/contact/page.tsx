import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <PageStub title="Let's talk" note={`The contact page is built in a later phase. Until then, write to ${site.email}.`} />;
}
