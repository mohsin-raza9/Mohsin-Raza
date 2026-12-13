/**
 * The links at the bottom of a project card. Each one exists only when the project really has it:
 * nothing is guessed, and a link that is missing or not a real address is simply not shown.
 */
import { isWebUrl } from "./stats";

export type ActionKind = "github" | "live" | "caseStudy";

export interface ProjectAction {
  kind: ActionKind;
  label: string;
  href: string;
  /** Opens another website, so it opens in a new tab. A case study on this site is not external. */
  external: boolean;
}

export interface ActionSource {
  status: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
}

/** A repository address: github.com/owner/repo, with nothing hidden in the host or the scheme. */
export function isGithubRepoUrl(value: string | undefined): boolean {
  if (!value || !isWebUrl(value)) return false;
  const url = new URL(value);
  if (url.protocol !== "https:" || !["github.com", "www.github.com"].includes(url.hostname)) return false;
  return url.pathname.split("/").filter(Boolean).length >= 2;
}

/** A case study page: an address on this site ("/case-studies/…") or a web address. */
export function isCaseStudyUrl(value: string | undefined): boolean {
  if (!value) return false;
  return isWebUrl(value) || (value.startsWith("/") && !value.startsWith("//"));
}

/**
 * Code first, then the live site, then the case study, so the most useful link ends up last,
 * like the reference. "Completed" does not mean a site is online: only the "Live" status does.
 */
export function projectActions(project: ActionSource): ProjectAction[] {
  const actions: ProjectAction[] = [];
  if (isGithubRepoUrl(project.githubUrl)) {
    actions.push({ kind: "github", label: "GitHub", href: project.githubUrl as string, external: true });
  }
  if (project.status === "Live" && isWebUrl(project.liveUrl)) {
    actions.push({ kind: "live", label: "Visit Site", href: project.liveUrl as string, external: true });
  }
  if (isCaseStudyUrl(project.caseStudyUrl)) {
    const href = project.caseStudyUrl as string;
    actions.push({ kind: "caseStudy", label: "Read Case Study", href, external: isWebUrl(href) });
  }
  return actions;
}
