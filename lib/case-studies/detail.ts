/**
 * What the case study page works out from the data instead of storing it again: the badges under
 * the breadcrumb, the buttons under the picture, the heading and the previous and next projects.
 * Plain functions with no React in them, so each rule can be tested on its own.
 */
import { caseStudies, caseStudyFilterRules, CASE_STUDY_KIND_LABEL, hasPage, type CaseStudy } from "@/data/case-studies";
import { projectActions } from "@/lib/work/actions";

/** The heading in two tones: black, then grey. Without a `detail.heading` the whole title is black. */
export function caseStudyHeading(study: CaseStudy): { text: string; faint?: string } {
  return study.detail?.heading ?? { text: study.title };
}

/**
 * The small rounded badges, in reading order: the kind of work (the same word the filters use,
 * unless the type already says it), the type, who it was for, the role, the place, the period and
 * where the project stands. A badge appears only when the project has that fact on record.
 */
export function caseStudyBadges(study: CaseStudy): string[] {
  const { project, detail, kind } = study;
  const type = project.type;

  const categories = caseStudyFilterRules
    .filter((rule) => rule.id !== "client" && rule.matches(study))
    .map((rule) => rule.label)
    .filter((label) => !type.toLowerCase().includes(label.toLowerCase()));

  const badges = [...categories, type, kind ? CASE_STUDY_KIND_LABEL[kind] : undefined, detail?.role, detail?.location, detail?.period, project.status];
  return badges.filter((badge): badge is string => Boolean(badge && badge.trim()));
}

export interface CaseStudyButton {
  kind: "live" | "github";
  label: string;
  href: string;
}

/**
 * The buttons under the picture. "Visit Live Site" appears only for a project marked Live that has
 * a real public address (the same rule the Work page uses; a project that is only "Completed" is
 * not shown as live, even if it has an address). "View code on GitHub" appears only for a real
 * repository address. With neither, the row is not drawn at all.
 */
export function caseStudyButtons(study: CaseStudy): CaseStudyButton[] {
  const actions = projectActions(study.project);
  const live = actions.find((action) => action.kind === "live");
  const github = actions.find((action) => action.kind === "github");
  return [
    ...(live ? [{ kind: "live" as const, label: "Visit Live Site", href: live.href }] : []),
    ...(github ? [{ kind: "github" as const, label: "View code on GitHub", href: github.href }] : []),
  ];
}

export interface CaseStudyNeighbour {
  study: CaseStudy;
  /** False when the project has a card but no page (only possible with a list that includes one): the card is shown, and is not a link. */
  published: boolean;
}

/**
 * The project before and the project after in `list` (the case studies with a page, in the order of
 * the cards on /case-studies, when a page asks; every card when no list is given). The ends
 * wrap round, so the first project has a previous one (the last) and the last has a next one (the
 * first); with only two projects there is one neighbour, and with one there is none. An entry's
 * `detail.neighbours` overrides either side with another project.
 */
export function caseStudyNeighbours(study: CaseStudy, list: CaseStudy[] = caseStudies): { previous?: CaseStudyNeighbour; next?: CaseStudyNeighbour } {
  const index = list.findIndex((candidate) => candidate.slug === study.slug);
  if (index < 0 || list.length < 2) return {};

  const at = (position: number) => list[(position + list.length) % list.length];
  const choose = (slug: string | undefined, fallback: CaseStudy) => {
    const chosen = slug ? list.find((candidate) => candidate.slug === slug && candidate.slug !== study.slug) : undefined;
    return chosen ?? fallback;
  };
  const wrap = (target: CaseStudy): CaseStudyNeighbour => ({ study: target, published: hasPage(target) });

  const previous = choose(study.detail?.neighbours?.previous, at(index - 1));
  const next = choose(study.detail?.neighbours?.next, at(index + 1));

  return {
    previous: previous.slug === next.slug ? undefined : wrap(previous),
    next: wrap(next),
  };
}
