import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { caseStudies, caseStudiesHero, CASE_STUDY_KIND_LABEL, getCaseStudy } from "@/data/case-studies";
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
      for (const text of [study.from, study.to, study.highlight.value, study.highlight.label]) {
        assert.ok(text.trim().length > 0, `${study.slug}: empty text`);
      }
      assert.ok(study.story.problem.length > 0 && study.story.build.length > 0, `${study.slug}: no write-up`);
      assert.equal(study.project.caseStudyUrl, undefined, `${study.slug}: detail pages are not built yet`);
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

  it("has the hero text that was asked for", () => {
    assert.equal(caseStudiesHero.heading, "Real projects.");
    assert.equal(caseStudiesHero.faint, "Real problems solved.");
  });
});
