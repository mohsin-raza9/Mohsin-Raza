import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

/** Holding page until the real Work page is built. */
export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return <PageStub title="Work" note="Selected projects are added in a later phase." />;
}
