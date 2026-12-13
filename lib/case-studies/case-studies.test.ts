import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { caseStudies, caseStudiesCta, caseStudiesHero, caseStudyFilterRules, caseStudyFilters, CASE_STUDY_KIND_LABEL, getCaseStudy, hasPage } from "@/data/case-studies";
import { applyFilter, ALL_FILTER } from "@/lib/work/filters";
import { projects } from "@/data/projects";
import { work } from "@/data/work";

describe("case study data", () => {
  it("has one case study for every real project, in a stable order", () => {
    assert.equal(caseStudies.length, projects.length);
    assert.deepEqual(new Set(caseStudies.map((study) => study.slug)), new Set(projects.map((project) => project.slug)));
  });

  it("uses slugs that are unique and safe in a web address, ready for /case-studies/<slug>", () => {
    const slugs = caseStudies.map((study) => study.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, slug);
  });

  it("finds a case study by slug and returns nothing for an unknown one", () => {
    assert.equal(getCaseStudy("appna")?.project.name, "APPNA");
    assert.equal(getCaseStudy("no-such-project"), undefined);
  });

  it("writes something in every text field and never links to a page that does not exist", () => {
    for (const study of caseStudies) {
      for (const text of [study.title, study.problem, study.solution, study.highlight.value, study.highlight.label]) {
        assert.ok(text.trim().length > 0, `${study.slug}: empty text`);
      }
      assert.ok(study.story.problem.length > 0 && study.story.build.length > 0, `${study.slug}: no write-up`);
      /* the Work page links to a case study only once it has a page, and always to this site's own route */
      assert.equal(study.project.caseStudyUrl, hasPage(study) ? `/case-studies/${study.slug}` : undefined, `${study.slug}: link to the page, or no link`);
    }
  });

  it("only uses the kinds that have a label, and marks the team projects the data already says are team projects", () => {
    for (const study of caseStudies) {
      if (study.kind) assert.ok(study.kind in CASE_STUDY_KIND_LABEL, `${study.slug}: unknown kind`);
      if (study.project.note === "Team project") assert.equal(study.kind, "Team", `${study.slug}: should be a team project`);
    }
  });

  it("states no figure that has no source: no money, percentages or traffic numbers in the highlights", () => {
    for (const study of caseStudies) {
      assert.doesNotMatch(`${study.highlight.value} ${study.highlight.label}`, /[€$£%]|\b\d+\s?(k|m|\+)\b|revenue|traffic|conversion|visitors/i, study.slug);
    }
  });

  it("keeps the case study and the Work page in step on the facts they share", () => {
    for (const study of caseStudies) assert.deepEqual(study.project, work.find((project) => project.slug === study.slug));
  });

  it("writes each card as a short story: a \"How I …\" heading, a problem and what was built", () => {
    for (const study of caseStudies) {
      assert.match(study.title, /^How (I|our team) .+\.$/, `${study.slug}: heading`);
      assert.ok(study.title.length <= 64, `${study.slug}: heading is too long for two lines`);
      assert.ok(study.problem.endsWith(".") && study.solution.endsWith("."), `${study.slug}: sentences`);
      assert.ok(`${study.problem} ${study.solution}`.length <= 200, `${study.slug}: description is too long for a card`);
      assert.ok(study.highlight.value.length <= 24, `${study.slug}: highlight is too long to be prominent`);
      assert.ok(study.highlight.label.length <= 52, `${study.slug}: highlight label would wrap to two lines and push its rule out of line`);
    }
  });

  it("shows only the filters that have a case study, each with its real count", () => {
    assert.deepEqual(caseStudyFilters[0], { id: ALL_FILTER, label: "All", count: caseStudies.length });
    for (const filter of caseStudyFilters.slice(1)) {
      assert.ok(filter.count > 0, `${filter.id}: an empty filter is shown`);
      assert.equal(applyFilter(caseStudies, caseStudyFilterRules, filter.id).length, filter.count, filter.id);
    }
    const shown = new Set(caseStudyFilters.map((filter) => filter.id));
    for (const rule of caseStudyFilterRules) {
      const matches = caseStudies.filter(rule.matches).length;
      assert.equal(shown.has(rule.id), matches > 0, `${rule.id}: shown only while it has a case study`);
    }
  });

  it("keeps a case study in the same category as its project on the Work page", () => {
    const web = applyFilter(caseStudies, caseStudyFilterRules, "web").map((study) => study.slug);
    assert.ok(web.includes("appna") && web.includes("fitness-calculator") && !web.includes("spam-detection"));
    const ai = applyFilter(caseStudies, caseStudyFilterRules, "ai").map((study) => study.slug);
    assert.deepEqual(new Set(ai), new Set(["spam-detection", "house-price", "telemetry"]));
  });

  it("falls back to every case study for an unknown filter, and lists no Mobile or Client work until a project belongs there", () => {
    assert.equal(applyFilter(caseStudies, caseStudyFilterRules, "no-such-filter").length, caseStudies.length);
    const ids = caseStudyFilters.map((filter) => filter.id);
    assert.ok(!ids.includes("mobile") && !ids.includes("client"));
  });

  it("has the hero text that was asked for", () => {
    assert.equal(caseStudiesHero.heading, "Real projects.");
    assert.equal(caseStudiesHero.faint, "Real problems solved.");
  });

  it("closes with the call to action that was asked for: a plain link to the contact page, no booking", () => {
    assert.equal(`${caseStudiesCta.heading} ${caseStudiesCta.faint}`, "Want results like these?");
    assert.equal(caseStudiesCta.button.label, "Start a Project");
    assert.equal(caseStudiesCta.button.href, "/contact");
    assert.doesNotMatch(JSON.stringify(caseStudiesCta), /book|calendly|appointment|schedul|meeting/i);
  });
});
