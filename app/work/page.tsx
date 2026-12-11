import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return <PageStub title="Work" note="Selected projects are added in a later phase." />;
}
