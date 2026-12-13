import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyTemplate } from "@/components/case-study/CaseStudyTemplate";
import { getPublishedCaseStudy, publishedCaseStudies } from "@/data/case-studies";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/* Every case study that has a page is built ahead of time. Any other address, including a project
   that is on the list but has no page yet, is the site's "not found" page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedCaseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getPublishedCaseStudy(slug);
  if (!study) return {};
  return { title: `${study.project.name} case study`, description: `${study.problem} ${study.solution}` };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getPublishedCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudyTemplate study={study} />;
}
