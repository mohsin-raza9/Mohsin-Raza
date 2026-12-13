import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { caseStudies, getCaseStudy, getPublishedCaseStudy, hasPage, publishedCaseStudies, type CaseStudy } from "@/data/case-studies";
import { work } from "@/data/work";
import { caseStudyBadges, caseStudyButtons, caseStudyHeading, caseStudyNeighbours } from "./detail";

function study(slug: string): CaseStudy {
  const found = getCaseStudy(slug);
  assert.ok(found, `no case study called ${slug}`);
  return found;
}

/** A copy of a case study whose project has other facts, to try each rule without touching the data. */
function withProject(slug: string, changes: Partial<CaseStudy["project"]>): CaseStudy {
  const base = study(slug);
  return { ...base, project: { ...base.project, ...changes } };
}

describe("case study pages", () => {
  it("only has pages for case studies that exist, found by slug, and never for an unknown slug", () => {
    assert.ok(publishedCaseStudies.length >= 1);
    for (const page of publishedCaseStudies) {
      assert.ok(caseStudies.includes(page), `${page.slug}: not on the list`);
      assert.equal(getPublishedCaseStudy(page.slug), page);
      assert.ok(hasPage(page));
    }
    assert.equal(getPublishedCaseStudy("no-such-project"), undefined);
    assert.equal(getPublishedCaseStudy(""), undefined);
  });

  it("gives a project that has a card but no written page no route", () => {
    const withoutPage = caseStudies.filter((candidate) => !hasPage(candidate));
    assert.ok(withoutPage.length > 0);
    for (const candidate of withoutPage) assert.equal(getPublishedCaseStudy(candidate.slug), undefined);
  });

  it("writes every page from real, plain content: a heading that reads as the title, steps with text, no booking or invented figures", () => {
    for (const page of publishedCaseStudies) {
      const { detail } = page;

      const heading = caseStudyHeading(page);
      assert.equal([heading.text, heading.faint].filter(Boolean).join(" "), page.title, `${page.slug}: the heading must read as the card title`);

      assert.ok(detail.fromTo.from.trim() && detail.fromTo.to.trim(), `${page.slug}: from and to`);
      assert.ok(detail.pictureAlt.trim().length >= 12, `${page.slug}: describe the picture`);

      assert.ok(detail.steps.length >= 1 && detail.steps.length <= 6, `${page.slug}: one to six steps`);
      for (const step of detail.steps) {
        assert.ok(step.title.trim().length > 0 && step.title.length <= 40, `${page.slug}: step title "${step.title}"`);
        assert.ok(step.text.trim().length > 0, `${page.slug}: step text`);
      }

      for (const result of detail.results ?? []) {
        assert.ok(result.label.trim().length > 0, `${page.slug}: result label`);
        assert.ok(Boolean(result.value || result.text), `${page.slug}: a result needs a value or a text`);
      }

      if (detail.lesson) assert.ok(detail.lesson.text.trim().length > 0, `${page.slug}: lesson text`);

      const everything = JSON.stringify(detail);
      assert.doesNotMatch(everything, /calendly|book (a|my) (call|session|audit)|appointment|free (audit|session|consult)/i, `${page.slug}: no booking`);
      /* a figure with a percent sign or a currency is a business result, and none is on record */
      assert.doesNotMatch(everything, /\d\s?%|[$£€]\s?\d|\bPKR\b/, `${page.slug}: no unverified figures`);
    }
  });

  it("says which neighbour is a page, and only points an override at a project that exists", () => {
    for (const page of publishedCaseStudies) {
      for (const slug of [page.detail.neighbours?.previous, page.detail.neighbours?.next]) {
        if (slug) assert.ok(getCaseStudy(slug), `${page.slug}: neighbour ${slug} does not exist`);
      }
    }
  });
});

describe("the written case studies", () => {
  it("has a page for every project that has a verified part of its own to describe, and for no other", () => {
    /* Transport Hub is a team Final Year Project with no commit and no contribution of Mohsin's on record: it keeps its card, not a page */
    assert.deepEqual(
      caseStudies.filter((candidate) => !hasPage(candidate)).map((candidate) => candidate.slug),
      ["transport-hub"],
    );
    assert.equal(publishedCaseStudies.length, caseStudies.length - 1);
  });

  it("tells each project as its own story: no two pages share a heading, a line or a lesson", () => {
    for (const pick of [
      (page: CaseStudy) => page.title,
      (page: CaseStudy) => page.detail!.fromTo.to,
      (page: CaseStudy) => page.detail!.lesson?.text ?? page.slug,
      (page: CaseStudy) => page.detail!.steps.map((step) => step.text).join(" "),
    ]) {
      const seen = publishedCaseStudies.map(pick);
      assert.equal(new Set(seen).size, seen.length);
    }
  });

  it("lists only technologies the project has, so a page never claims one it did not use", () => {
    for (const page of publishedCaseStudies) {
      for (const technology of page.detail.stack ?? []) {
        assert.ok(page.project.technologies.includes(technology), `${page.slug}: ${technology} is not one of the project's technologies`);
      }
    }
  });

  it("says where the team's work starts on every project that is a team project with a recorded team note", () => {
    for (const page of publishedCaseStudies) {
      if (!page.story.build.some((line) => line.startsWith("Team project:"))) continue;
      assert.match(JSON.stringify(page.detail.results ?? []), /team|together/i, `${page.slug}: say what the team built`);
    }
  });

  it("shows a live button only for the one project that is live, and a code button for every public repository", () => {
    const live = publishedCaseStudies.filter((page) => caseStudyButtons(page).some((button) => button.kind === "live"));
    assert.deepEqual(
      live.map((page) => page.slug),
      ["fitness-calculator"],
    );
    for (const page of publishedCaseStudies) {
      const hasCodeButton = caseStudyButtons(page).some((button) => button.kind === "github");
      assert.equal(hasCodeButton, Boolean(page.project.githubUrl), `${page.slug}: code button`);
    }
  });

  it("never uses a case study's own address for an outside link", () => {
    for (const page of publishedCaseStudies) {
      for (const button of caseStudyButtons(page)) assert.match(button.href, /^https:\/\//, `${page.slug}: ${button.kind}`);
    }
  });

  it("keeps the Work page's project and the case study page's project the same", () => {
    for (const page of publishedCaseStudies) assert.deepEqual(page.project, work.find((project) => project.slug === page.slug));
  });
});

describe("badges", () => {
  it("shows the kind of work, the type and the status, and only what is on record", () => {
    assert.deepEqual(caseStudyBadges(study("spam-detection")), ["AI & ML", "Machine learning app", "Completed"]);
    /* the type already says "Web", "SEO" or "Desktop", so the same word is not repeated */
    assert.deepEqual(caseStudyBadges(study("mugisub")), ["Web app", "Team project", "In progress"]);
    assert.deepEqual(caseStudyBadges(study("fitness-calculator")), ["SEO website", "Team project", "Live"]);
    assert.deepEqual(caseStudyBadges(study("python-tools")), ["Desktop app", "Internship project", "Completed"]);
  });

  it("adds the role, the place and the period only when they are written, in that order, before the status", () => {
    const base = study("spam-detection");
    const detailed: CaseStudy = {
      ...base,
      kind: "Freelance",
      detail: { ...base.detail!, role: "Full-stack developer", location: "Lahore, Pakistan", period: "2026" },
    };
    assert.deepEqual(caseStudyBadges(detailed), ["AI & ML", "Machine learning app", "Freelance project", "Full-stack developer", "Lahore, Pakistan", "2026", "Completed"]);
  });

  it("never makes an empty or repeated badge", () => {
    for (const candidate of caseStudies) {
      const badges = caseStudyBadges(candidate);
      assert.equal(new Set(badges).size, badges.length, `${candidate.slug}: repeated badge`);
      for (const badge of badges) assert.ok(badge.trim().length > 0);
    }
  });
});

describe("buttons", () => {
  it("shows no buttons for a project that has neither a live site nor a repository", () => {
    assert.deepEqual(caseStudyButtons(study("spam-detection")), []);
  });

  it("does not call a project live because it has an address: only the Live status does", () => {
    const completed = withProject("spam-detection", { status: "Completed", liveUrl: "https://example.com/app" });
    assert.deepEqual(caseStudyButtons(completed), []);
    const live = withProject("spam-detection", { status: "Live", liveUrl: "https://example.com/app" });
    assert.deepEqual(caseStudyButtons(live), [{ kind: "live", label: "Visit Live Site", href: "https://example.com/app" }]);
  });

  it("hides the live button when the address is missing or is not a web address", () => {
    assert.deepEqual(caseStudyButtons(withProject("fitness-calculator", { githubUrl: undefined, liveUrl: undefined })), []);
    assert.deepEqual(caseStudyButtons(withProject("fitness-calculator", { githubUrl: undefined, liveUrl: "not a url" })), []);
    assert.deepEqual(caseStudyButtons(withProject("fitness-calculator", { githubUrl: undefined, liveUrl: "javascript:alert(1)" })), []);
  });

  it("puts the live site first and the code second, and only links a real repository", () => {
    const both = caseStudyButtons(study("fitness-calculator"));
    assert.deepEqual(
      both.map((button) => button.kind),
      ["live", "github"],
    );
    assert.equal(both[0].href, "https://fitcalculato.com/");
    assert.equal(both[1].label, "View code on GitHub");

    assert.deepEqual(caseStudyButtons(withProject("gameverse", { githubUrl: "https://example.com/not-github" })), []);
    assert.deepEqual(
      caseStudyButtons(study("gameverse")).map((button) => button.kind),
      ["github"],
    );
  });
});

describe("previous and next", () => {
  const first = caseStudies[0];
  const last = caseStudies[caseStudies.length - 1];

  it("follows the order of the cards", () => {
    const middle = caseStudies[4];
    const { previous, next } = caseStudyNeighbours(middle);
    assert.equal(previous?.study.slug, caseStudies[3].slug);
    assert.equal(next?.study.slug, caseStudies[5].slug);
  });

  it("wraps round at both ends, so the first and the last project each have two neighbours", () => {
    assert.equal(caseStudyNeighbours(first).previous?.study.slug, last.slug);
    assert.equal(caseStudyNeighbours(first).next?.study.slug, caseStudies[1].slug);
    assert.equal(caseStudyNeighbours(last).next?.study.slug, first.slug);
    assert.equal(caseStudyNeighbours(last).previous?.study.slug, caseStudies[caseStudies.length - 2].slug);
  });

  it("on the pages themselves, goes round the case studies that have a page, in the order of the cards, and never to a missing page", () => {
    const pages = publishedCaseStudies;
    assert.ok(pages.length >= 3);
    const order = caseStudies.map((candidate) => candidate.slug);
    pages.forEach((page, index) => {
      const { previous, next } = caseStudyNeighbours(page, pages);
      assert.equal(previous?.study.slug, pages[(index - 1 + pages.length) % pages.length].slug);
      assert.equal(next?.study.slug, pages[(index + 1) % pages.length].slug);
      for (const neighbour of [previous, next]) {
        assert.ok(neighbour?.published, `${page.slug}: a neighbour without a page`);
        assert.notEqual(neighbour?.study.slug, page.slug);
      }
    });
    /* the order of the pages is the order of the cards */
    assert.deepEqual(
      pages.map((page) => page.slug),
      order.filter((slug) => pages.some((page) => page.slug === slug)),
    );
    /* walking "next" from the first page visits every page once and comes back */
    const seen: string[] = [];
    let at = pages[0];
    do {
      seen.push(at.slug);
      at = caseStudyNeighbours(at, pages).next!.study as typeof at;
    } while (at.slug !== pages[0].slug);
    assert.equal(new Set(seen).size, pages.length);
  });

  it("marks a neighbour as a page only when it has one", () => {
    for (const candidate of caseStudies) {
      const { previous, next } = caseStudyNeighbours(candidate);
      for (const neighbour of [previous, next]) if (neighbour) assert.equal(neighbour.published, hasPage(neighbour.study));
    }
  });

  it("never points a project at itself", () => {
    for (const candidate of caseStudies) {
      const { previous, next } = caseStudyNeighbours(candidate);
      assert.notEqual(previous?.study.slug, candidate.slug);
      assert.notEqual(next?.study.slug, candidate.slug);
    }
  });

  it("copes with a short list: none for one project, one neighbour for two", () => {
    assert.deepEqual(caseStudyNeighbours(first, [first]), {});
    assert.deepEqual(caseStudyNeighbours(first, []), {});
    const two = caseStudyNeighbours(first, [first, caseStudies[1]]);
    assert.equal(two.previous, undefined);
    assert.equal(two.next?.study.slug, caseStudies[1].slug);
  });

  it("returns nothing for a project that is not in the list", () => {
    assert.deepEqual(caseStudyNeighbours({ ...first, slug: "not-listed" }), {});
  });

  it("lets an entry choose its own neighbours, and ignores a choice that is the project itself or unknown", () => {
    const base = study("spam-detection");
    const choose = (neighbours: { previous?: string; next?: string }): CaseStudy => ({ ...base, detail: { ...base.detail!, neighbours } });

    const chosen = caseStudyNeighbours(choose({ previous: "gameverse", next: "appna" }));
    assert.equal(chosen.previous?.study.slug, "gameverse");
    assert.equal(chosen.next?.study.slug, "appna");

    const ignored = caseStudyNeighbours(choose({ previous: "spam-detection", next: "no-such-project" }));
    const normal = caseStudyNeighbours(base);
    assert.equal(ignored.previous?.study.slug, normal.previous?.study.slug);
    assert.equal(ignored.next?.study.slug, normal.next?.study.slug);
  });
});
