import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isCaseStudyUrl, isGithubRepoUrl, projectActions } from "@/lib/work/actions";
import { publishedCaseStudies } from "@/data/case-studies";
import { work } from "@/data/work";

const kinds = (source: Parameters<typeof projectActions>[0]) => projectActions(source).map((action) => action.kind);

describe("isGithubRepoUrl", () => {
  it("accepts a repository address", () => {
    assert.equal(isGithubRepoUrl("https://github.com/mohsin-raza9/transport-hub1"), true);
    assert.equal(isGithubRepoUrl("https://github.com/mohsin-raza9/transport-hub1/"), true);
  });

  it("rejects a profile page, another site, a look-alike host, plain http and nothing", () => {
    assert.equal(isGithubRepoUrl("https://github.com/mohsin-raza9"), false);
    assert.equal(isGithubRepoUrl("https://gitlab.com/mohsin-raza9/app"), false);
    assert.equal(isGithubRepoUrl("https://github.com.evil.example/mohsin-raza9/app"), false);
    assert.equal(isGithubRepoUrl("http://github.com/mohsin-raza9/app"), false);
    assert.equal(isGithubRepoUrl("not a url"), false);
    assert.equal(isGithubRepoUrl(""), false);
    assert.equal(isGithubRepoUrl(undefined), false);
  });
});

describe("isCaseStudyUrl", () => {
  it("accepts a page on this site or a web address", () => {
    assert.equal(isCaseStudyUrl("/case-studies/appna"), true);
    assert.equal(isCaseStudyUrl("https://example.com/case"), true);
  });

  it("rejects anything else", () => {
    assert.equal(isCaseStudyUrl("//evil.example/x"), false);
    assert.equal(isCaseStudyUrl("javascript:alert(1)"), false);
    assert.equal(isCaseStudyUrl("case-studies/appna"), false);
    assert.equal(isCaseStudyUrl(""), false);
    assert.equal(isCaseStudyUrl(undefined), false);
  });
});

describe("projectActions", () => {
  it("shows nothing when a project has no links", () => {
    assert.deepEqual(projectActions({ status: "Completed" }), []);
  });

  it("shows the live site only for a Live project with a real address", () => {
    assert.deepEqual(kinds({ status: "Live", liveUrl: "https://example.com" }), ["live"]);
    assert.deepEqual(kinds({ status: "Live" }), []);
    assert.deepEqual(kinds({ status: "Live", liveUrl: "example.com" }), []);
  });

  it("does not treat a completed project as online", () => {
    assert.deepEqual(kinds({ status: "Completed", liveUrl: "https://example.com" }), []);
    assert.deepEqual(kinds({ status: "In progress", liveUrl: "https://example.com" }), []);
    assert.deepEqual(kinds({ status: "Concept", liveUrl: "https://example.com" }), []);
  });

  it("orders the links: code, live site, case study", () => {
    const actions = projectActions({
      status: "Live",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/a/b",
      caseStudyUrl: "/case-studies/x",
    });
    assert.deepEqual(
      actions.map((action) => [action.kind, action.label, action.external]),
      [
        ["github", "GitHub", true],
        ["live", "Visit Site", true],
        ["caseStudy", "Read Case Study", false],
      ],
    );
  });

  it("drops a repository address that is not a repository", () => {
    assert.deepEqual(kinds({ status: "Completed", githubUrl: "https://github.com/a" }), []);
  });
});

describe("the real projects", () => {
  it("only link to addresses that were checked", () => {
    for (const project of work) {
      for (const action of projectActions(project)) {
        assert.match(action.href, /^(https:\/\/|\/)/, `${project.slug} ${action.kind}`);
      }
    }
  });

  it("show a live link on exactly the projects that are Live", () => {
    const live = work.filter((project) => kinds(project).includes("live")).map((project) => project.slug);
    const statusLive = work.filter((project) => project.status === "Live" && project.liveUrl).map((project) => project.slug);
    assert.deepEqual(live, statusLive);
    assert.deepEqual(live, ["fitness-calculator"]);
  });

  it("show a case study link on exactly the projects whose case study has a page, and keep it apart from the external links", () => {
    const withLink = work.filter((project) => kinds(project).includes("caseStudy")).map((project) => project.slug);
    assert.deepEqual(withLink.sort(), publishedCaseStudies.map((page) => page.slug).sort());
    for (const project of work) {
      const caseStudy = projectActions(project).find((action) => action.kind === "caseStudy");
      if (!caseStudy) continue;
      assert.equal(caseStudy.href, `/case-studies/${project.slug}`);
      assert.equal(caseStudy.external, false, `${project.slug}: a case study on this site is not an external link`);
      for (const other of projectActions(project).filter((action) => action.kind !== "caseStudy")) {
        assert.equal(other.external, true, `${project.slug}: ${other.kind} is an outside link`);
        assert.ok(!other.href.startsWith("/"), `${project.slug}: ${other.kind} must not point at this site`);
      }
    }
  });

  it("link the code of every project that has a public repository", () => {
    const withCode = work.filter((project) => kinds(project).includes("github")).map((project) => project.slug);
    assert.deepEqual(withCode.sort(), [
      "appna",
      "fitness-calculator",
      "gameverse",
      "mugisub",
      "python-tools",
      "tax-calculator",
      "telemetry",
      "transport-hub",
    ]);
  });
});
