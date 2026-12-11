import { toolkit } from "@/data/content";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

function fullYearsSince(start: string, now = new Date()) {
  const [year, month] = start.split("-").map(Number);
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  return { months: Math.max(months, 0), years: Math.floor(months / 12) };
}

/** Every number is counted from the data files, so it can't drift from the truth. */
export function getStats() {
  const { months, years } = fullYearsSince(site.careerStart);

  return [
    { value: String(projects.length), label: "Projects featured here" },
    { value: String(projects.filter((project) => project.liveUrl).length), label: "Live demos you can try" },
    { value: String(toolkit.length), label: "Tools in my kit" },
    years >= 1
      ? { value: `${years}+`, label: "Years as a software engineer" }
      : { value: String(months), label: "Months as a software engineer" },
  ];
}
