import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { publishedCaseStudies } from "@/data/case-studies";
import { work, workFilters, workFilterRules, workStats } from "@/data/work";
import { ALL_FILTER, applyFilter, visibleFilters, type FilterRule } from "./filters";
import { countProjects, isWebUrl } from "./stats";

interface Item {
  name: string;
  tags: string[];
}

const items: Item[] = [
  { name: "a", tags: ["web"] },
  { name: "b", tags: ["web", "seo"] },
  { name: "c", tags: ["ai"] },
];
const rules: FilterRule<Item>[] = [
  { id: "web", label: "Web", matches: (item) => item.tags.includes("web") },
  { id: "seo", label: "SEO", matches: (item) => item.tags.includes("seo") },
  { id: "mobile", label: "Mobile", matches: (item) => item.tags.includes("mobile") },
];

describe("filters", () => {
  it("shows All first, then only the filters that have a project", () => {
    assert.deepEqual(visibleFilters(items, rules), [
      { id: ALL_FILTER, label: "All", count: 3 },
      { id: "web", label: "Web", count: 2 },
      { id: "seo", label: "SEO", count: 1 },
    ]);
  });

  it("never offers a filter with no projects", () => {
    assert.ok(!visibleFilters(items, rules).some((option) => option.id === "mobile"));
    assert.ok(visibleFilters(items, rules).every((option) => option.count > 0));
  });

  it("All shows every project, a filter shows only its own", () => {
    assert.equal(applyFilter(items, rules, ALL_FILTER).length, 3);
    assert.deepEqual(applyFilter(items, rules, "web").map((item) => item.name), ["a", "b"]);
    assert.deepEqual(applyFilter(items, rules, "seo").map((item) => item.name), ["b"]);
  });

  it("a filter that does not exist shows everything instead of nothing", () => {
    assert.equal(applyFilter(items, rules, "gone").length, 3);
  });

  it("with no projects there is still an All filter, showing 0", () => {
    assert.deepEqual(visibleFilters([], rules), [{ id: ALL_FILTER, label: "All", count: 0 }]);
  });
});

describe("statistics", () => {
  const base = { status: "Completed" };

  it("counts a live website only with the Live status and a web address", () => {
    const counts = countProjects([
      { status: "Live", liveUrl: "https://example.com" },
      { status: "Live" },
      { status: "Live", liveUrl: "not a url" },
      { status: "Live", liveUrl: "javascript:alert(1)" },
      { status: "Completed", liveUrl: "https://demo.example.com" },
      { status: "In progress", liveUrl: "https://example.org" },
    ]);
    assert.equal(counts.liveWebsites, 1);
    assert.equal(counts.total, 6);
  });

  it("counts a country once, ignores blanks and does not guess", () => {
    assert.equal(countProjects([base, base]).countries, 0);
    assert.equal(countProjects([{ ...base, country: "  " }, { ...base, country: "" }]).countries, 0);
    assert.equal(
      countProjects([{ ...base, country: "Pakistan" }, { ...base, country: "pakistan " }, { ...base, country: "UK" }]).countries,
      2,
    );
  });

  it("counts a case study only when a page address is written", () => {
    assert.equal(countProjects([base, { ...base, caseStudyUrl: "" }]).caseStudies, 0);
    assert.equal(countProjects([{ ...base, caseStudyUrl: "/case-studies/one" }, { ...base, caseStudyUrl: "https://example.com/x" }]).caseStudies, 2);
  });

  it("isWebUrl accepts http(s) only", () => {
    assert.ok(isWebUrl("https://fitcalculato.com/"));
    assert.ok(isWebUrl("http://example.com"));
    assert.ok(!isWebUrl(undefined));
    assert.ok(!isWebUrl(""));
    assert.ok(!isWebUrl("ftp://example.com"));
    assert.ok(!isWebUrl("example.com"));
  });
});

describe("the real projects", () => {
  const slugsOf = (id: string) => applyFilter(work, workFilterRules, id).map((project) => project.slug).sort();

  it("offers exactly the filters that have projects", () => {
    assert.deepEqual(
      workFilters.map((filter) => filter.id),
      ["all", "web", "seo", "ai", "desktop"],
    );
    assert.ok(!workFilters.some((filter) => filter.id === "mobile" || filter.id === "client"));
  });

  it("All shows all of them", () => {
    assert.equal(slugsOf(ALL_FILTER).length, work.length);
    assert.equal(workFilters[0].count, work.length);
  });

  it("puts each project under the right filters", () => {
    assert.deepEqual(slugsOf("web"), ["appna", "fitness-calculator", "gameverse", "mugisub", "tax-calculator", "transport-hub"]);
    assert.deepEqual(slugsOf("seo"), ["fitness-calculator"]);
    assert.deepEqual(slugsOf("ai"), ["house-price", "spam-detection", "telemetry"]);
    assert.deepEqual(slugsOf("desktop"), ["python-tools"]);
    assert.deepEqual(slugsOf("mobile"), []);
    assert.deepEqual(slugsOf("client"), []);
  });

  it("every filter count equals the projects it shows", () => {
    for (const filter of workFilters) assert.equal(slugsOf(filter.id).length, filter.count);
  });

  it("the four statistics come from the data", () => {
    const [total, countries, live, caseStudies] = workStats;
    assert.equal(total.value, work.length);
    assert.equal(live.value, work.filter((project) => project.status === "Live" && project.liveUrl).length);
    // no project has a country written on it yet, so that stays empty rather than guessed
    assert.equal(countries.value, null);
    // a case study counts once it has a page, and the number is that count: nothing is typed in by hand
    assert.equal(caseStudies.value, work.filter((project) => project.caseStudyUrl?.startsWith("/case-studies/")).length);
    assert.equal(caseStudies.value, publishedCaseStudies.length);
  });
});
