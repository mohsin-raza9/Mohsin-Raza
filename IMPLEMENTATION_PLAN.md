# Implementation plan

Rebuild of the Mohsin Raza portfolio, following [DESIGN_REFERENCE.md](./DESIGN_REFERENCE.md).

## Working rules

1. One phase at a time. Nothing from the next phase until you approve the current one.
2. Each phase: build, run lint, type-check and production build, then screenshot at 1366 px and 390 px and compare with the reference.
3. Scroll and hover effects are checked at more than one position, not from a single screenshot.
4. Each phase gets its own branch. Approved phases merge into `rebuild/integration`. `main` changes only when you say so, so the current site stays as it is until then.
5. Design values come from one tokens file. A change in a later phase that affects an earlier one is called out.
6. No invented clients, numbers or testimonials.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, Lucide React, Geist (self-hosted).

## Phases

| Phase | Branch | Build | Done when |
|---|---|---|---|
| 0 | `rebuild/phase-0-analysis` | This analysis and plan. No code. | You approve |
| 1 | `rebuild/phase-1-foundation` | Clean app, tokens, font, button, eyebrow pill, word reveal, fade-up, header, mobile menu | Header matches at both widths; nav pill slides |
| 2 | `rebuild/phase-2-hero` | Heading, glows, 8-card fan, tags, mouse tilt, scroll spread, quote and stats | Fan opens, spreads and tilts as specified |
| 3 | `rebuild/phase-3-story` | Moving strip, statement with image chips, services | Strip loops and pauses; chips pop in |
| 4 | `rebuild/phase-4-work` | Selected work with scroll assembly | Checked at start, middle and end of scroll; off below 900 px |
| 5 | `rebuild/phase-5-numbers-tools` | Bento with fly-in and count-ups; floating toolkit | Tiles settle exactly into the grid; nothing overlaps on phones |
| 6 | `rebuild/phase-6-process-megatext` | Process cards; giant scroll text | Text lines move in opposite directions, no page overflow |
| 7 | `rebuild/phase-7-cta-footer` | CTA panel and footer | Whole home page compared top to bottom |
| 8 | `rebuild/phase-8-projects` | Work page (`/work`) with filters | Filters and counts correct |
| 9 | `rebuild/phase-9-case-studies` | Case study list and detail pages | Every project has a page |
| 10 | `rebuild/phase-10-about-contact` | About and Contact | Contact actions work |
| 11 | `rebuild/phase-11-polish` | Responsive, keyboard, reduced motion, speed, SEO; merge to `main` | Your final approval, then deploy |

## Mapping the content to Mohsin

| Reference slot | Mohsin's version |
|---|---|
| Hero headline | headline about models and web apps (draft for approval) |
| 8 fan cards | his 5 projects plus 3 skill cards (Python, data, web apps), labelled as skills |
| 4 floating tags | project or skill handles |
| Client logo strip | tools or project names. He has no client list, so none is shown as clients |
| Stats and bento | only real counts, for example 5 projects and 2 live ML apps |
| 4 services | machine learning apps, data work, web apps, Python tooling |
| 6 work cards | his 5 projects; the sixth slot becomes a "your project" card |
| Giant text and footer name | his own phrase and "Mohsin Raza" |

## Needed from you

| When | What |
|---|---|
| Before Phase 2 | Artwork choice (below) |
| Before Phase 2 | Approve headline and quote drafts |
| Before Phase 5 | Confirm the numbers |
| Before Phase 10 | LinkedIn link, booking link and phone number, if wanted |

### Artwork choice

- **A. Image files (recommended, closest match).** Claude writes one matching prompt per card; you generate them in any image tool and send the files.
- **B. Drawn in code.** Claude draws original SVG scenes. No extra work for you, but flatter and less rich than the reference.
- **C. Your own screenshots.** Real project screenshots in the card frames. Honest and quick, but a different look.

Phases 1 and 2 can start with plain colour placeholders and swap the art in later.

## Open items

- Live demo links for the two ML apps have not been opened from here. Please check them once.
