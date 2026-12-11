import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Machine learning apps, web projects and Python tools.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" intro="Machine learning apps, a web project and Python tools. Filter them by status." />
      <ProjectGrid />
    </>
  );
}
