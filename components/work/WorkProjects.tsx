import { work, workFilterRules, workFilters } from "@/data/work";
import { applyFilter } from "@/lib/work/filters";
import { ProjectCard } from "./ProjectCard";
import { WorkExplorer } from "./WorkExplorer";

/**
 * The projects section, prepared on the server. Every card is drawn here, so the drawings and the
 * long project texts never travel as JavaScript; the browser gets the filter list (which project
 * ids each pill shows) and the finished cards, and only decides which of them to put on screen.
 */
export function WorkProjects() {
  const filters = workFilters.map((filter) => ({
    id: filter.id,
    label: filter.label,
    slugs: applyFilter(work, workFilterRules, filter.id).map((project) => project.slug),
  }));
  const cards = Object.fromEntries(work.map((project) => [project.slug, <ProjectCard key={project.slug} project={project} />]));

  return <WorkExplorer filters={filters} cards={cards} total={work.length} />;
}
