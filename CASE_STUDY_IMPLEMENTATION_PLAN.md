# Case study detail pages: implementation plan

Analysis only. Nothing in this document changes the site: no page, route, component or data file has been touched. It records what the reference pages are made of, what the site already has, the architecture proposed for `/case-studies/[slug]`, which files would change, and the questions that need an answer before building. The facts about each project are in `CASE_STUDY_PROJECT_INVENTORY.md`.

## 0. How the references were studied, and what that cannot tell us

References: `https://laiba-babar.vercel.app/case-studies/quran-nlp`, `/hair-island` and `/grocerra-merchant-ai`. Studied on 13 Dec 2026.

- **No browser and no screenshots.** Claude in Chrome could not be enabled for this chat (the account requires a linked, trusted computer), and the message that asked for this analysis arrived without the screenshots it mentions. The only screenshot available is the earlier listing page. So the three references were read as page text: section order, headings, wording, chip and button presence, and the structure of the content.
- **Not measured, and so not claimed:** font sizes, spacing, colours, the exact black of the lesson section, image ratios, hover and entrance motion on the detail pages. This plan maps each part to the site's own tokens and existing patterns instead, and lists the measurements to take when screenshots are available (section 11).
- **GitHub pages** could not be re-read today (the fetch service was rate-limited for github.com). Project facts come from `data/projects.ts` and the READMEs already read.

## 1. What the three references share

Top to bottom, the three pages (Quran NLP, Hair Island, Grocerra Merchant AI) have the same skeleton. This is the reusable template.

| # | Section | What it holds | Always there? |
|---|---|---|---|
| 1 | Navbar | Home, Projects, Case studies, About, Contact and a "Book a call" button | Yes (global) |
| 2 | Breadcrumb | "Case studies / Project name", the first part links back to the list | Yes |
| 3 | Metadata chips | A row of small pills: location, kind of project, role, year, status | Yes, but which chips differ (section 2) |
| 4 | Heading | One `h1` written as a story: "How I ... ." | Yes |
| 5 | Problem to solution line | "From <the problem in a few words> → <the outcome in a few words>." | Yes |
| 6 | Hero image | One large image with descriptive alt text | Yes |
| 7 | Live website button | "Visit live site" over or beside the image | **No**, only when there is a live site |
| 8 | The problem | A short statement, shown as a pull quote | Yes |
| 9 | What we did | Three numbered steps (01, 02, 03), each a short title and one sentence | Yes |
| 10 | The result | Outcome of the work | Yes, in three different shapes (section 2) |
| 11 | The lesson | One or two editorial sentences, set large on a black section | Yes |
| 12 | Stack | A row of technology pills | Yes (2 to 4 pills) |
| 13 | Closing call to action | Small line, "Want results like *Project name?*", one sentence, a primary button, plus WhatsApp and Email | Yes |
| 14 | Previous / next | Two cards with a thumbnail and a short description, linking to sibling projects | Yes |
| 15 | Closing tagline | One line before the footer | Yes |
| 16 | Footer | The site footer | Yes (global) |

## 2. What differs, and what is conditional

### Between the three references

| Part | Quran NLP (research) | Hair Island (business website, e-commerce + SEO) | Grocerra Merchant AI (AI feature) |
|---|---|---|---|
| Chips | kind "Research project", subject "NLP", role, status "Completed". No place, no year | place, kind "Full-stack e-commerce + SEO", role, status "Live" | place, kind "AI feature", role, year, status "Live" |
| Hero image | a picture of the side-by-side comparison (from its alt text) | a screenshot of the store | a picture of a merchant scanning a barcode (from its alt text) |
| Live site button | none | yes | none, only the "Live" chip |
| Problem | a general observation, no quotation | a client quote | a client quote |
| Steps | three | three | three |
| Result | one thin bullet, no numbers | two bold text bullets | two stat callouts with numbers |
| Lesson | a short statement about wording | a statement about shoppers and finding products | a statement about AI removing a disliked job |
| Stack | Python, NLP | E-commerce, SEO, Responsive | Gemini API, Qwen, Next.js, Supabase |
| Neighbours | Alzheimer's Detection AI, Madni Food Products | Rose Cosmetic Clinic, Square Tours | Grocerra Agent, Grocerra Flutter Apps (other projects of the same client) |

### By kind of project, applied to Mohsin's work

The references cover research, AI and business-website/SEO. For web application and SEO-site projects there is no reference page, so those two columns are derived from Mohsin's data, not copied from anywhere.

| Part | Research | AI / machine learning | Business website | SEO | Web application |
|---|---|---|---|---|---|
| Example here | none among the ten | Spam Detection, House Price, Telemetry | none (no client site is recorded) | Fitness Calculator | Tax Calculator, APPNA, Transport Hub, MugiSub, GameVerse (and the desktop tools for the same shape) |
| Hero | graph or comparison | illustration of the model or tool | screenshot | screenshot of the live site | screenshot or illustration |
| Live button | rare | only if a demo runs | yes | yes | only if deployed |
| GitHub button | optional | useful (code is the evidence) | rare | optional | useful |
| Problem | observation | observation | client quote | observation | observation |
| Result | method, no numbers | what the model does; accuracy only if recorded | numbers if the client confirms them | indexing and traffic only if measured | features delivered, status |
| Lesson | on interpretation | on what the model can and cannot do | on the customer | on search | on the build |
| Notable extras | none | dataset and metric when known | location, client name | what was changed for search | team note, what was built by whom |

### Conditional parts (the rule for each)

| Part | Shown only when | Today |
|---|---|---|
| Live website button | the project's status is "Live" **and** it has a real web address (the same rule as `projectActions` on the Work page) | Fitness Calculator only |
| GitHub button | the project has a real repository address (`isGithubRepoUrl`) | 8 of 10 |
| Country chip | a country is recorded on the project | none |
| Year chip | a year is recorded | none |
| Kind chip | a kind is recorded | 7 of 10 |
| Team credit line | the project is a team project (kind "Team" or the project's `note`); the sentence is its "Team project:" build line when it has one | 5 of 10 (3 of them have the sentence: MugiSub, APPNA, Transport Hub) |
| Hero screenshot | the project has an `image` | none (illustrations are used) |
| Client quote | a real client quote is recorded | none, so the problem is shown as a plain statement without quotation marks or attribution |
| Result stat callouts | a measured number is recorded | none |
| Result text points | always possible, from recorded facts | all |
| Lesson (black section) | the lesson text is written and approved | none yet (question 4) |
| Steps | the project has build lines about Mohsin's own work | 9 of 10 (Transport Hub has none) |

Every section component returns nothing when its data is missing, so a project with less on record gets a shorter page, never an empty block and never an invented one.

## 3. What the site already has (to reuse, not copy)

| Need | Existing piece |
|---|---|
| Navbar, footer | `components/layout/Header.tsx` and `Footer.tsx` are rendered once by `app/layout.tsx`; a page returns only its sections. The navbar already marks "Case studies" as current on `/case-studies/<slug>` (`useActiveNav` matches the path prefix), so the Header needs no change. |
| Logo | `components/brand/*`, in the Header and Footer. |
| Global type and colour | Geist, tokens in `@theme` (`app/globals.css`): ink, soft, mute, faint, line, panel, accents; radii (`--radius-card`, `--radius-panel`, ...); `text-hero`, `text-lead`; the `wrap` container. |
| Entrance motion | `Rise` (on load), `Reveal` (on scroll, with `index` for staggering), `SplitText` (two-tone heading, words sharpen in), `Pop`, `PauseOffscreen`. framer-motion through `LazyMotion`. Reduced motion handled globally. |
| Small label | `components/ui/Eyebrow.tsx` (green-dot pill). |
| Buttons | `components/ui/Button.tsx` (`href`, `variant` primary / line / light / ghost, `arrow`). |
| Dark closing panel | `components/work/CtaRings.tsx` and `work-cta.module.css`, already reused by the Case studies page. |
| Pictures | `components/art` (`Artwork`), `components/about/TransportArt.tsx`; `next/image` when a project has `image`. |
| Cards and filter pills | `components/case-studies/*` (listing). |
| Project data | `data/projects.ts` → `data/work.ts` → `data/case-studies.ts`, `getCaseStudy(slug)`. |
| Link rules | `lib/work/actions.ts` (`isGithubRepoUrl`, `isWebUrl`, `projectActions`). |
| Page transitions | None exist (no `template.tsx`, `loading.tsx` or `error.tsx`). The plan adds none; the detail pages use the same entrances as every other page. |
| Breadcrumb | Does not exist; one small new component. |

## 4. Proposed architecture

One reusable, data-driven template. No component per project.

```
app/case-studies/[slug]/page.tsx        server component, statically generated
  └─ <CaseStudyHero/>      breadcrumb, chips, h1, from-to line, picture, buttons
     <CaseStudyProblem/>
     <CaseStudySteps/>
     <CaseStudyResult/>
     <CaseStudyLesson/>    the black section
     <CaseStudyStack/>
     <CaseStudyCta/>       "Want results like <Project>?"
     <CaseStudyNeighbours/> previous / next
```

### 4.1 Route and static generation

- `app/case-studies/[slug]/page.tsx`.
- `generateStaticParams()` returns `caseStudies.map(({ slug }) => ({ slug }))`. All ten pages are generated at build time.
- `export const dynamicParams = false`, so an unknown slug returns the site's existing 404 (`app/not-found.tsx`); the page also calls `notFound()` if `getCaseStudy(slug)` is empty.
- `params` is awaited (Next 16 passes it as a promise).
- `generateMetadata` returns a title and description for each page (project name plus "case study"; the description is the recorded problem and solution, already limited to 200 characters by a test). The root layout's title template adds "| Mohsin Raza". Nothing else about SEO is added; `app/sitemap.ts` is a separate decision (question 8).
- The page is a server component. Only `Reveal`, `SplitText` and `CtaRings` run in the browser, as on the listing page, so the JavaScript weight stays close to `/case-studies`.

### 4.2 Data: one entry per project

A new project is added by adding **one entry** and its assets. The entry extends what the listing already has (`kind`, `title`, `problem`, `solution`, `highlight`) with a `detail` block:

```ts
interface CaseStudyDetail {
  /** "From <from> → <to>." under the heading. */
  fromTo: { from: string; to: string };
  /** Alt text for the hero picture. */
  pictureAlt: string;
  /** Mohsin's role, only if he states one ("Front-end developer"). Left out otherwise. */
  role?: string;
  /** The problem as a pull quote. `quote` is for a real client quote only; `attribution` goes with it. */
  problem: { text: string; quote?: { by: string } };
  /** Numbered steps. 1 to 4. Each title is a label over a recorded sentence. */
  steps: { title: string; text: string }[];
  /** Facts only. Stats need a measured number; points are plain sentences. */
  result: { stats?: { value: string; label: string }[]; points: string[] };
  /** Mohsin's own words. Left out until approved. */
  lesson?: string;
  /** Overrides the project's technologies when the case study needs a shorter list. */
  stack?: string[];
  /** One extra block for a project that has something special to show (see 4.5). */
  extra?: { title: string; points: string[] };
}
```

What is **derived**, not written again: breadcrumb, status and type and kind chips, the team credit line, the hero picture, the live and GitHub buttons, the stack pills, previous and next, the page title and the CTA heading.

Where it lives: `data/case-studies.ts` currently imports `data/work.ts`. To make `data/work.ts` aware of case studies without a circular import (so the Work card link and the Work "Case studies" count follow the data automatically), the written entries move into a new file with no imports from Work (`data/case-study-entries.ts`), and `data/case-studies.ts` keeps assembling `caseStudies`, filters, hero and CTA. After that, adding a project is: one entry in `data/projects.ts`, one in `data/case-study-entries.ts`, and any images. Everything else (card, detail page, filter counts, Work link, Work stat, static params, previous and next) follows.

### 4.3 Section components

All in a new `components/case-study/` folder, each with its own CSS module where it needs geometry, all server components except what the motion kit already provides.

| Component | Built from | Conditional on |
|---|---|---|
| `Breadcrumb` | a `nav` with an ordered list; last item `aria-current="page"` | none |
| `CaseStudyHero` | `Rise`, `Eyebrow`-style chips, `SplitText as="h1"`, the from-to line, `Artwork` / `TransportArt` / `next/image`, `Button` | live button, GitHub button, each chip, team credit |
| `CaseStudyProblem` | `Reveal`, large pull-quote type | quote attribution |
| `CaseStudySteps` | `Reveal` with `index` stagger, numbered `ol` | at least one step |
| `CaseStudyResult` | `Reveal`; stat callouts or text points | stats only if present |
| `CaseStudyLesson` | near-black panel (`--color-ink`, `--radius-panel`), large white type; its own module; no rings, so it does not look like the closing panel | lesson present |
| `CaseStudyStack` | the pills style already used for filters and tags | stack present |
| `CaseStudyCta` | the same pieces as `CaseStudiesCta` (`CtaRings`, `work-cta.module.css`, `SplitText` with the project name in grey, `Button variant="light"`) | none |
| `CaseStudyNeighbours` | `Artwork` thumbnail, name, one line, links | none (wraps around at the ends) |

`CaseStudiesCta` and the listing components stay untouched; the detail CTA is a sibling that reuses the same CSS and rings, not an edit of the approved file.

### 4.4 Previous and next

`lib/case-studies/neighbours.ts` (pure function, with tests): previous and next by the order of the cards on the listing, wrapping around at the ends so every page has two. The reference's neighbours are curated; ours are simply the listing order. If a different pairing is wanted (for example, related projects), a `related` slug pair in the entry overrides it.

### 4.5 Extras for special projects

The template has one optional `extra` block (title and points) for what does not fit elsewhere, for example Transport Hub's "What the platform does" (from its README) or Python Desktop Tools' "The three tools". It is a normal data field, not a per-project component.

### 4.6 Linking changes (the only edits outside the new files)

| File | Change |
|---|---|
| `components/case-studies/CaseStudyCard.tsx` and `case-studies-list.module.css` | The card becomes a link to `/case-studies/<slug>` (the heading is the link, stretched over the card the way the About page's "View" links are). "Case study coming soon" becomes "Read case study". The picture, text and hover effects stay. |
| `data/work.ts` | `caseStudyUrl` is filled from the case study entries for every project that has one. |
| Effect on `/work` | Each Work card gets its existing "Read Case Study" link (`projectActions` already supports it), and the "Case studies" number in the stats row changes from a dash to the real count (10). Both are intended, but it is a visible change on an approved page, so it is called out here. |
| `lib/case-studies/case-studies.test.ts` | The test that says no project has a `caseStudyUrl` is replaced by one that says each has `/case-studies/<slug>`. |
| New tests | every entry has valid detail (1 to 4 steps, text lengths, no booking or money words, no figures that are not in the entry); slugs unique and equal to the static params; neighbours wrap; a live button only for a Live project with a real address. |

Not touched: Header, Footer, Logo, `app/globals.css`, `app/layout.tsx`, `next.config.ts`, `components/motion/*`, `components/ui/*`, `components/art`, `components/about/*`, the listing hero, filters and CTA, the Contact and About pages, `data/about.ts`, `data/site.ts`.

## 5. Section-by-section mapping to Mohsin's data

| Page part | Source | Notes |
|---|---|---|
| Breadcrumb | slug, project name | "Case studies" links to `/case-studies` |
| Chips | `project.type`, `kind`, `status` | e.g. "Web app", "Team project", "In progress". No country or year chips. |
| `h1` | `study.title` | already written ("How I ...") |
| From → To | `detail.fromTo` | new short wording per project, cut from the recorded problem and what was built; needs approval |
| Hero picture | `project.image` else the project's illustration | illustrations are 1:1 drawings on a 400 x 400 canvas; the hero crops them with `slice`, as the cards do |
| Buttons | `project.liveUrl` (Live only), `project.githubUrl` | "Visit live site" and "View code on GitHub"; GitHub is the main button for most projects |
| The problem | `story.problem` | no client quote |
| What I did | `story.build`, minus "Team project:" and "Part of" lines | each recorded sentence stays word for word; the step title is a short label |
| The result | recorded facts only | for example the highlight, the status, what exists now |
| The lesson | `detail.lesson` | see question 4 |
| Stack | `project.technologies` | |
| CTA | `caseStudiesCta.text` and button | heading "Want results like <Project name>?" |
| Previous / next | neighbours | |

The two sentence styles must stay honest: "I" for what Mohsin built, "we" or "the team" where the recorded text says a team built it (Fitness Calculator, Tax Calculator, APPNA, Transport Hub, MugiSub).

## 6. Content rules (what the pages will not contain)

- No client names, client quotes, testimonials, revenue, traffic, ranking or conversion figures, model accuracy or user counts unless Mohsin supplies and confirms them. None is on record today.
- No "free session", "30 minutes", "book a call" or calendar link (the site has no booking system; `bookingUrl` is empty).
- No lesson text that Mohsin has not approved.
- No live button for a project that is not "Live"; the Streamlit demos stay without one until they run again.
- Transport Hub: no claim about what Mohsin built until he writes it.

## 7. Motion and design decisions

- One entrance sequence at the top (`Rise` for the breadcrumb and chips, `SplitText` for the heading, `Rise` for the from-to line and the picture); each lower section appears once with `Reveal`, steps staggered by `index`. No new keyframes, easing or library.
- Hover: the same lift and arrow nudge as `Button`; neighbour cards use the `data-art-hover` effect the listing cards use.
- The lesson is the one dramatic moment: a large near-black panel with big type. The closing panel keeps its rings and glow; the two are separated by the stack row so they do not read as the same block.
- Phone: single column; chips wrap; buttons stack; steps stack with the number above the text; neighbours stack.
- Reduced motion and `noscript` are covered by the existing CSS (`[data-reveal]` becomes visible).
- Measurements (heading size, column width, spacing) will be taken from the reference when screenshots exist (section 11); until then the heading uses the listing hero's scale, one step smaller if the reference shows it.

## 8. Files

**New (when approved)**

- `app/case-studies/[slug]/page.tsx`
- `components/case-study/` : `Breadcrumb`, `CaseStudyHero`, `CaseStudyProblem`, `CaseStudySteps`, `CaseStudyResult`, `CaseStudyLesson`, `CaseStudyStack`, `CaseStudyCta`, `CaseStudyNeighbours`, and one CSS module per component that needs geometry
- `data/case-study-entries.ts` (the entries, moved out of `data/case-studies.ts` and extended with `detail`)
- `lib/case-studies/neighbours.ts` and tests

**Modified**

- `data/case-studies.ts` (imports the entries; adds the `detail` type and `getNeighbours`)
- `data/work.ts` (fills `caseStudyUrl`)
- `components/case-studies/CaseStudyCard.tsx`, `case-studies-list.module.css` (the card links)
- `lib/case-studies/case-studies.test.ts`

**Maybe, with approval:** `app/sitemap.ts` (question 8).

## 9. Phases

The rule stays: one phase, tested, screenshots, wait for approval.

| Phase | What | Visible result |
|---|---|---|
| 1 | Data split, `detail` type, the route with static generation, hero (breadcrumb, chips, heading, from-to, picture, buttons) and the problem, for **Fitness Calculator only** (the one live project). Not linked from anywhere yet. | `/case-studies/fitness-calculator` (all other slugs 404) |
| 2 | Steps, result, lesson (black), stack | the full body of one page |
| 3 | Closing panel, previous / next, last details | a complete page |
| 4 | Detail content for the other nine projects (after the answers in section 10), static params for all ten | ten pages |
| 5 | Linking: listing cards, Work cards and stat, tests | pages reachable from the site |
| 6 | Audit: accessibility, overflow at 1440 to 320, reduced motion, Lighthouse, JavaScript weight against `/case-studies`, every link | report |

Branching: the work should continue from `rebuild/phase-23-case-studies-cta`. The Work and Case studies branches (`rebuild/phase-16-work-hero` to `rebuild/phase-23-case-studies-cta`, 11 commits in all, plus `fix/mobile-header-gap`) are stacked and not in `main` yet; opening and merging their pull requests first keeps the new work from stacking on top of yet another unmerged branch.

## 10. Questions that need an answer (with the default if there is none)

1. **Kind** for GameVerse, Telemetry Data Unifier and Email Spam Detection: Personal, Team or Freelance? *Default: no kind chip.*
2. **Transport Hub:** what did Mohsin build, and is it finished? *Default: the page describes the platform from its README, under "What the platform does", claims no role, and shows "In progress".*
3. **From → To lines and step titles:** may they be written from the recorded sentences and shown to Mohsin for approval before they go on a page? *Default: yes, as drafts in the data file, reviewed in Phase 4.*
4. **The lesson section:** the black section needs one or two sentences per project in Mohsin's own words, and none is on record. Does he write them, or approve drafts? *Default: the section stays hidden for any project without an approved lesson.*
5. **Pictures:** use the code-drawn illustrations (as the listing does), restore the two old screenshots (Fitness Calculator, Tax Calculator) from git history, or supply real screenshots? *Default: illustrations; no screenshots.*
6. **Closing panel:** one button ("Start a Project") like the listing, or also WhatsApp and Email links as in the reference? *Default: the button, plus small WhatsApp and Email links from `data/site.ts`.*
7. **Closing tagline** ("Let's build what your business needs."): the site's footer already closes the page. *Default: not added.*
8. **Sitemap:** `app/sitemap.ts` lists only `/` and `/contact`. Add `/work`, `/about`, `/case-studies` and the ten detail pages? *Default: not touched.*
9. **Status wording:** Streamlit demos stay "Completed" without a live button until they run again; GameVerse and MugiSub have no live address on record. Is there one to add?
10. **Unanswered from before:** open pull requests for the stacked Work and Case studies branches; whether the artwork on the cards should stay square (the reference uses 4:5); the final MR logo.

## 11. Measurements to take once screenshots are available

Hero heading size and width; chip height and gap; hero picture ratio and radius; problem pull-quote size; step number size and column layout; result stat size; lesson panel padding, type size and black value; stack pill size; CTA layout; neighbour card ratio; vertical rhythm between sections at 1440 and 390. These decide only sizes inside the new CSS modules; they do not change the architecture above.

## 12. Risks and conflicts to avoid

1. **Circular import.** `data/case-studies.ts` imports `data/work.ts`; `work.ts` cannot import it back. The entries move to their own file for that reason (4.2).
2. **Invented content.** The reference has client quotes, numbers and a lesson on every page. None of that exists for Mohsin, so the template makes each optional and the content rules (section 6) are enforced by tests.
3. **Dead links.** The Work "Read Case Study" links and the listing card links are switched on only in Phase 5, after all ten pages exist, so nothing links to a missing page.
4. **A visible change on `/work`.** The "Case studies" stat changes from a dash to 10 (4.6).
5. **CSS specificity.** Unlayered CSS-module rules beat Tailwind utilities; geometry stays in the component's module and utilities are not used to override it.
6. **One `h1` per page,** a landmark `nav` for the breadcrumb, and the neighbours as links with clear names.
7. **Stacked branches** (section 9).
8. **Streamlit demos.** Marked Completed, not Live, with no button, so no visitor is sent to a broken app.
9. **Static generation.** `dynamicParams = false` plus `generateStaticParams` means a project added to the data but missing its entry simply has no page, and the listing never links to it.
