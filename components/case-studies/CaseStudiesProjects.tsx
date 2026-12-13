import { caseStudies, caseStudyFilterRules, caseStudyFilters } from "@/data/case-studies";
import { applyFilter } from "@/lib/work/filters";
import { CaseStudiesExplorer } from "./CaseStudiesExplorer";
import { CaseStudyCard } from "./CaseStudyCard";

/**
 * The filters and the cards, prepared on the server from data/case-studies.ts (the one source for
 * both). Every card is drawn here, so the drawings and the texts never travel as JavaScript; the
 * browser gets the filter list (which case studies each pill shows, and how many) and the finished
 * cards, and only decides which of them to put on screen.
 */
export function CaseStudiesProjects() {
  const filters = caseStudyFilters.map((filter) => ({
    id: filter.id,
    label: filter.label,
    count: filter.count,
    slugs: applyFilter(caseStudies, caseStudyFilterRules, filter.id).map((study) => study.slug),
  }));
  const cards = Object.fromEntries(caseStudies.map((study) => [study.slug, <CaseStudyCard key={study.slug} study={study} />]));

  return <CaseStudiesExplorer filters={filters} cards={cards} total={caseStudies.length} />;
}
