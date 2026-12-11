import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <PageStub title="About" note="The About page is built in a later phase." />;
}
