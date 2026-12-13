import type { PublishedCaseStudy } from "@/data/case-studies";
import { CaseStudyCta } from "./CaseStudyCta";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyLesson } from "./CaseStudyLesson";
import { CaseStudyNeighbours } from "./CaseStudyNeighbours";
import { CaseStudyProblem } from "./CaseStudyProblem";
import { CaseStudyResults } from "./CaseStudyResults";
import { CaseStudySteps } from "./CaseStudySteps";
import { CaseStudyStack } from "./CaseStudyStack";

/**
 * The one template every case study page is drawn with. It only arranges sections; each section
 * reads its part of the data and draws nothing when that part is missing, so a project with less
 * on record gets a shorter page and never an empty block. The navbar and footer come from the root
 * layout, so they are not part of this.
 *
 *   hero (breadcrumb, badges, heading, from-to, picture, buttons)
 *   the problem · what I did · the result · the lesson (black) · stack
 *   closing panel · previous and next project
 */
export function CaseStudyTemplate({ study }: { study: PublishedCaseStudy }) {
  return (
    <>
      <CaseStudyHero study={study} />
      <CaseStudyProblem study={study} />
      <CaseStudySteps study={study} />
      <CaseStudyResults study={study} />
      <CaseStudyLesson study={study} />
      <CaseStudyStack study={study} />
      <CaseStudyCta study={study} />
      <CaseStudyNeighbours study={study} />
    </>
  );
}
