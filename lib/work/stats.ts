/**
 * The four numbers on the Work page, counted from the project data. Nothing is typed in by hand:
 * a number is only as big as the evidence on the projects themselves.
 */

export interface CountableProject {
  status: string;
  liveUrl?: string;
  country?: string;
  caseStudyUrl?: string;
}

/** True for a real web address (http or https). An empty or broken one is never counted as a site. */
export function isWebUrl(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}

export function countProjects(projects: readonly CountableProject[]) {
  const countries = new Set(
    projects.flatMap((project) => {
      const country = project.country?.trim();
      return country ? [country.toLowerCase()] : [];
    }),
  );

  return {
    total: projects.length,
    // a live website needs the "Live" status and a working web address, both written on the project
    liveWebsites: projects.filter((project) => project.status === "Live" && isWebUrl(project.liveUrl)).length,
    // a country counts once, however many projects are there
    countries: countries.size,
    // a case study counts once its page address is written on the project
    caseStudies: projects.filter((project) => isWebUrl(project.caseStudyUrl) || project.caseStudyUrl?.startsWith("/")).length,
  };
}
