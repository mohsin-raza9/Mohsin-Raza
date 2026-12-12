# About page: implementation plan

Phase 1 of the About page. Nothing here changes the site; it records what exists, what will be reused, and exactly which files the About work may touch.

Reference studied in a real browser on 12 Dec 2026: `https://laiba-babar.vercel.app/about` (desktop at 1366 px, phone at 390 px by loading the page in a 390 px frame). The site is Mohsin's own: [https://mohsin-raza-developer.vercel.app/](https://mohsin-raza-developer.vercel.app/).

## 1. Existing architecture

| Topic | What is there |
|---|---|
| Framework | Next.js 16.5 App Router, React 19, TypeScript, pnpm. No new package is needed. |
| Routing | `app/page.tsx` (home), `app/work/page.tsx`, `app/contact/page.tsx`, `app/about/page.tsx`, `app/style-guide/page.tsx`, `app/api/contact/route.ts`, `app/not-found.tsx`. |
| `/about` today | A holding page: `PageStub` with the title "About", `robots: { index: false }`. It is the only thing in `app/about/page.tsx`. |
| Navbar | `components/layout/Header.tsx`, included once in `app/layout.tsx` (`<Header />`, then `<main id="main">{children}</main>`, then `<Footer />`). A page returns only its own sections and never renders the navbar or footer. The nav already has an About link and marks it current on `/about` (`useActiveNav.ts`). |
| Footer | `components/layout/Footer.tsx` with `BigName.tsx`, included once in `app/layout.tsx`. |
| Logo | `components/brand/Logo.tsx`, `LogoMark.tsx` (the MR monogram) and `paths.ts`. |
| Styling | Tailwind CSS v4. All tokens live in `@theme` at the top of `app/globals.css` (colours, radii, shadows, type scale, breakpoints, easings). Component-specific CSS sits in `*.module.css` beside the component. |
| Font | Geist, self-hosted (`app/fonts/geist-latin.woff2`), weights 400 to 800. |
| Data | Copy and facts live in `data/*.ts` (`site.ts`, `projects.ts`, `contact.ts` ...). |

**Tokens that matter for About**

- Ink `#0b0b0b`, mute `#6e6d6a`, faint `#878682` (the grey half of headings), line `#e6e5e2`, panel `#f5f5f3`.
- Accents: blue `#2f6bff`, green `#16a34a`, orange `#ff5a1f`, pink `#ff4f9a`, purple `#6b4cff`, yellow `#ffc93c`.
- Hero wash: lavender, sky, cream and blush (`--color-lavender` ... `--color-blush`).
- Radii: tag `0.875rem`, card `1.375rem`, panel `1.75rem`, button `0.75rem`.
- Type: `text-hero` is `clamp(2.625rem, 6vw, 5.25rem)` with line height 0.98 and letter spacing -0.055em; `text-lead` for the paragraph under it.
- Breakpoints (min-width): `phone` 561, `tablet` 761, `nav` 941, `desk` 1001 px.
- Container: the `wrap` utility, 1240 px wide at most.

**Existing animation system**

- framer-motion through `LazyMotion` (`MotionProvider`), used with `m.` components, `useMotionValue`, `useSpring`, `useTransform`. No second animation library.
- Entrances are plain CSS driven by `data-reveal` attributes in `globals.css`. `useReveal` (an IntersectionObserver) adds `data-in` once an element is on screen. Reduced motion is handled in the same file.
- `PauseOffscreen` pauses looping animations in sections that are off screen.
- Page transitions: the site has none beyond these entrances, so none will be added.

**Existing assets**

- No photographs or screenshots. Every project picture is an illustration drawn in code in `components/art/` (`Artwork`, `artwork` map: spam, house, game, subtitles, toolkit, telemetry, store, cafe, fitness, tax, members). Hero cards, project cards and case studies share this one set.
- Technology icons live in `components/home/chips.tsx` (used by the toolkit section).

## 2. Components to reuse (not copied, not edited)

| Need | Reuse |
|---|---|
| Hero wash and the two column lines | `components/hero/HeroBackground.tsx` |
| Small pill above the heading | `components/ui/Eyebrow.tsx` |
| Two-tone heading with word-by-word blur reveal | `components/motion/SplitText.tsx` |
| Content that rises on load | `components/motion/Rise.tsx` |
| Primary and secondary buttons | `components/ui/Button.tsx` (`arrow`, `variant="line"`) |
| Floating coloured labels, bobbing and following the mouse | `components/ui/FloatTag.tsx` and `components/hero/FloatingTags.tsx` (accepts its own `items`, as the Contact hero does) |
| Project pictures on the tilted cards | `components/art` (`Artwork`, `artwork`) |
| Logo on the profile card | `components/brand/LogoMark.tsx` |
| Page container | the `wrap` utility |
| Site facts (name, location, availability, start year) | `data/site.ts` |

## 3. Existing animations to reuse

| Effect | Where it already exists | Used for |
|---|---|---|
| Words sharpen in one after another | `SplitText` | Hero heading |
| Rise on load, staggered by delay | `Rise` / `data-reveal="load"` | Label, paragraph, buttons |
| Cards swing out from the middle on a spring | `CardFan.tsx` (`animate` spring, entry angles) | The two tilted project cards |
| Label pops in, then bobs slowly | `FloatTag` (`pop` and `bob` keyframes) | Four floating labels |
| Labels follow the mouse at different depths | `FloatingTags` with `useSpring` mouse values (as `Hero.tsx`, `ContactHero.tsx`) | Labels and a light tilt of the card group |
| Illustration layers shift on hover | `[data-art-hover]` in `art.module.css` | Project cards |
| Lift on hover, button arrow nudge | `Button` | Both buttons |
| Reduced motion | `globals.css` and each component | Everything above |

Nothing new is introduced: no new easing, library or motion style.

## 4. Files that need modification

Only one existing file changes in the hero phase:

- `app/about/page.tsx`: replace the `PageStub` with the new hero. The metadata keeps `robots: { index: false }` and `app/sitemap.ts` is not touched, because the page is not finished until all its sections exist. Search indexing is switched on in the final About phase.

Not touched: `Header`, `Footer`, `BigName`, `Logo`, `app/globals.css`, `app/layout.tsx`, `data/site.ts`, every shared component in section 2, and every other route.

## 5. New files

| File | Purpose |
|---|---|
| `data/about.ts` | All About copy and facts (label, heading, paragraph, buttons, floating labels, profile card details). Editing it changes the page. |
| `components/about/AboutHero.tsx` | The hero section: wash, label, heading, paragraph, buttons, labels and the card group. |
| `components/about/ProfileCard.tsx` | The dark centre card (logo, availability, name, role, details). |
| `components/about/about-hero.module.css` | Geometry of the overlapping card group only (sizes, tilt, offsets, phone sizes). |

Later phases add `components/about/*` sections and extend `data/about.ts`. They will not touch shared files either.

## 6. About page section structure

What the reference has, top to bottom, and the plan for Mohsin. Only section 1 is built now.

| # | Reference section | Mohsin's version | Phase |
|---|---|---|---|
| 1 | Hero: pill, 3-line two-tone heading, paragraph, two buttons, overlapping card group (dark profile card between two tilted illustration cards) with three floating tags | Same structure with the supplied copy, four labels and Mohsin's own project illustrations | **2 (now)** |
| 2 | Four-column count row under the hero | Counts taken from `data/projects.ts` only | later |
| 3 | Problem statement: big heading left, three points right | Why a good website matters, in Mohsin's words | later |
| 4 | 30/60-day plan | How a project runs | later |
| 5 | Results | Real project outcomes only | later |
| 6 | Sites built | Selected projects from `data/projects.ts` | later |
| 7 | Why work with me | Reasons, no invented clients | later |
| 8 | Tools | Toolkit from `data/toolkit.ts` | later |
| 9 | Education | Software Engineering student, details to be supplied | later |
| 10 | Dark closing call to action | Reuse the existing closing panel | later |

### Hero measurements taken from the reference

| Part | Desktop 1366 px | Phone 390 px |
|---|---|---|
| Pill | 109 x 34, 12.5 px text, green dot | same |
| Heading | 82 px, line height 80 px, tracking -4.5 px, weight 600, last word in grey, 878 px wide, 3 lines | 42 px, 3 lines |
| Paragraph | 18.5 px, 513 px wide, mute grey, 4 lines | 16 px, 5 lines |
| Buttons | 48 px tall, side by side, 366 px together | stacked and centred |
| Card group | 760 x 420 stage, centred. Centre card 290 x 370, radius 24, ink fill with a warm glow at the top right, shadow `0 40px 70px -30px` at 45% black. Side cards 262 x 310 picture in a 9 px white mat (radius 24 and 17), tilted about 11 degrees either way, behind the centre card | stage 335 x 360, centre card 240 x 344, side cards about 185 x 225, only their outer edges show |
| Profile card | Logo tile, "Available" pill, name, role, hairline, 2 x 2 grid (Based in, Degree, Since, Clients) | same, one size down |
| Floating tags | Three, around the card group, bobbing about 10 px | hidden |
| Glows | Soft blue lower left, soft peach upper right, thin vertical lines at the container edges | same, smaller |

## 7. Potential conflicts to avoid

1. **Shared files.** Anything shared (`SplitText`, `FloatingTags`, `Eyebrow`, `Button`, `HeroBackground`, `art`) is only imported. If a shared component lacks something, About wraps it instead of editing it.
2. **CSS specificity.** Unlayered CSS-module rules beat Tailwind's layered utilities, so the card group's geometry lives in one module and Tailwind classes are not used to override it.
3. **Tailwind v4 `-translate-*`** use the CSS `translate` property, not `transform`. The tilted cards use `rotate` / `transform` set by framer-motion, so the two never fight over the same property.
4. **Headings.** One `h1` on the page. The profile card is not a heading.
5. **Honest content.** The reference's "Degree", "Clients" and country list are not copied. The profile card shows only facts that are in `data/site.ts` or in the brief: Lahore, working since 2025, studying Software Engineering, full-stack and AI.
6. **Floating labels on phones.** The reference hides them. Here they sit in a row under the buttons, as on the Contact page, so they are not lost.
7. **Label case.** The brief writes the small label in capitals; every pill on the site is sentence case, so it is "Full-stack & AI developer". Changing it is one line in `data/about.ts`.
8. **Search indexing.** The page stays `noindex` until the full About page exists.
9. **Layout shift and speed.** The group has fixed dimensions before it animates (no layout shift) and uses no images, only the in-code art, so no extra network requests.
10. **Header.** The sticky header is 4.5 rem tall; the hero's top padding already accounts for it (same as the home and Contact heroes).

## Phase 3 notes: Introduction and Development Journey

Hero changes asked for after review: label "About Mohsin", the heading "I build websites that rank on Google and bring you orders.", labels @Lahore / AI-Powered Solutions / SEO / Software Engineer, a multicolour top-right gradient on the profile card (kept flat, not 3D-tilted, so its text stays sharp), and "Web · SEO · AI" as the Focus line.

New files: `components/about/AboutIntro.tsx`, `about-intro.module.css`, `AboutJourney.tsx`, `about-journey.module.css`; copy and project picks live in `data/about.ts`. Modified: `app/about/page.tsx` (adds the two sections).

- **Introduction**: heading left, three paragraphs right split by fine rules, then three real projects (Fitness Calculator, GameVerse, Email Spam Detection: a website, a web application and an AI tool, as the text says). Pictures are the existing project illustrations; if a project gets a screenshot via `image` in `data/projects.ts`, it is used instead.
- **Journey**: three numbered stages under one line that draws itself across, with a dot on it where each stage starts. On phones each stage has its own line, drawn in turn.
- **Motion**: only the existing system (`SplitText`, `Reveal`, `useReveal` / `data-in`). The line and dots are CSS transitions in the section's own module, driven by the same `data-in` flag, with the site's easing. Reduced motion shows the finished state at once.

## Phase 4 notes: Introduction rework, Development Process and Featured Projects

**Introduction (changed after review).** The heading is now "Your idea deserves more" with "than just code." in grey on a third line, vertically centred against the list. The right side holds three client problems with their answers (website, AI and automation, SEO), each with a bold lead-in; no "I'm Mohsin" lines, no numbers or promises. The three project cards below read from the same `showcase` entries as the home page (name, stack chips, a View link) and sit level in one row.

**Development Process.** `AboutProcess.tsx` and `about-process.module.css`. Heading "How I get you results: my 30/60-day plan". Three steps (Free audit, Build or fix, Grow) with the texts from the brief, under a line that draws itself across (same `data-in` technique as the Journey, no dots). Each step has a small word ("Step"), a very large number, a title and a sentence. The brief says "five stages" but lists three, so three are built; a fourth and fifth are one entry each in `aboutProcess.stages`. The closing line is "The audit comes first, and it's free." with a link to /contact; the reference's "no obligation" is not copied because nothing on this site says it.

**Featured Projects.** `AboutProjects.tsx` and `about-projects.module.css`. The six projects the home page shows, one row each, picture and facts swapping sides every row, stacked on phones. Name, summary, stack, status, links and the contribution list are read from `data/projects.ts` (not modified); the kind, three features and the screenshot live in `featuredPlan` in `data/about.ts`.

- **Kinds** are Team project (the Work data says so), or Personal project (no team note; GameVerse has a single author in its repository; House Price Predictor says it belongs to the ML series). Nothing in the data marks a freelance project; if one of these was for a client, change its `kind` to "Freelance project". "Concept" exists in the type for design samples.
- **Screenshots**: Fitness Calculator (live site) and Tax Calculator (running app) are real, in `public/about/projects/`. The others use the project illustration, as on the home page, because their demos or images could not be loaded when the pictures were taken (Streamlit demos failed to start; GameVerse and MugiSub need Google-hosted assets and a database). To add one, drop a 4:3 `.webp` in that folder and add a `screenshot` entry to the project in `featuredPlan`.
- **Links**: a live link shows only while a project is marked "Live" (same rule as the home page); GitHub shows when `codeUrl` exists.
- The page stays `noindex` and out of `sitemap.ts` until the user says the About page is complete.

## Phase 5 notes: three featured projects, process labels, Websites marquee and "Why work with me"

**Featured Projects (changed after review).** Now three rows, in this order: MugiSub, Transport Hub, Tax Calculator, each with its illustration (the two screenshots were removed from `public/about/projects/`; the optional `screenshot` field is still supported). MugiSub and Tax Calculator are read from `data/projects.ts` as before. Transport Hub is not in that file, so it is described in `data/about.ts` from the repository's README, with a Code on GitHub link; its drawing is `components/about/TransportArt.tsx` (a map, a route, a "Next stop" label and a bus, built with the shared `Canvas` and kit pieces, so the shared art files are untouched). **Not on record, so not written:** what Mohsin built in Transport Hub and whether it is finished. Its "Team project" kind and "In progress" status are inferred and marked in the code; the Contribution row is hidden until a `mine` list is added.

**Process labels.** Each step has its own small word and number: Week 1, Weeks 2–4, Days 31–60. The closing line is unchanged ("The audit comes first, and it's free."); the reference's "Week 1 is free, with no obligation." is a one-line swap in `aboutProcess.closing` if that promise is true.

**Websites I've built.** `AboutWebsites.tsx` + `about-websites.module.css`, same measurements as the reference: a full-width band between two fine rules, names in large semibold type scrolling right to left in a seamless loop (two copies of the list, the second `aria-hidden` and out of the tab order, the track moves exactly half its width over 46 s). It stops while the mouse is over it or a link has keyboard focus. A click on a name stops it for good and opens that project's link in a new tab; the Pause/Play button beside the heading (and a click between names) starts it again, which also covers touch screens and the WCAG rule for moving content. Reduced motion: no scrolling, the names wrap into rows and the copy is hidden. Each name links the way the home page does it: live site only while a project is marked Live, else its code on GitHub, else /work (Email Spam Detection and House Price Predictor have neither yet, so they go to /work). Names come from `data/projects.ts` plus Transport Hub.

**Why business owners work with me.** `AboutWhy.tsx` + `about-why.module.css`: four rows (number, title, one sentence) between fine rules, three columns on desktop and a number column plus text on phones; the rows fade up one after another with the existing `Reveal`. The copy is the reference's. "I work around UK, EU and Australian hours" is a claim to check before launch.

## Phase 6 notes: tools, education and certificates, closing black section

New files: `AboutTools.tsx`, `AboutEducation.tsx`, `AboutCta.tsx` with a CSS module each, `data/tool-icons.ts`; the copy lives in `data/about.ts` (`aboutTools`, `aboutEducation`, `aboutCta`). `app/about/page.tsx` adds the three after "Why business owners work with me". Nothing else is touched (no Navbar, Footer, global CSS, Work page or approved sections).

**The tools behind the work.** Sizes follow the reference: heading left with a short note on the right, then six groups in two columns, each under a fine rule with the title (24 px), four logos (28 px, ink, blue on hover) and the names as small chips. The groups fade up with the existing `Reveal`. Changes asked for: no Framer Motion in Frontend; Django replaces Laravel and Flask is gone in Backend; Commerce is replaced by "SEO & Tools" (Google Search Console, Ahrefs, Technical SEO, On-Page SEO, Core Web Vitals, AI Search Visibility). Logos come from the Simple Icons set (`data/tool-icons.ts`, CC0). Ahrefs has no logo in that set, so the four SEO logos are Search Console, Lighthouse (Core Web Vitals), Analytics and Perplexity (AI search). The logos only decorate (`aria-hidden`); every tool is named in the chips. The reference's note says it is "exploring LangChain and vector databases"; that is not on record for Mohsin, so the note says "Chosen per project. Currently going deeper into AI and full-stack development.", which follows the third stage of the Journey.

**Education and certificates.** The degree on the left (small line, large title, school), certificates as ruled rows with the issuer at the end. BS Software Engineering, Virtual University of Pakistan; Python Programming (Oasis Infobyte), Technology Job Simulation (Deloitte Australia), McKinsey.org Forward Program (McKinsey.org). The reference shows dates under the degree; none are on record for Mohsin, so the small line says "Currently studying", which the About hero already states. Add the real dates to `aboutEducation.degree.when` when known.

**Closing black section.** Left-aligned, near-black, a two-tone question ("orders?" in grey), one line of text, three buttons (Book my free audit, WhatsApp me, Email, using the existing `Button`) and a row of small links (phone, LinkedIn, GitHub), all from `data/site.ts`. The footer has its own rounded top, so the section runs 3 rem under it (negative bottom margin, same radius value) and the footer's corners show black instead of white; the two read as one block.


## Phase 9 notes: final quality audit

Scope: the whole About page (Hero to closing black section) against the reference, at 1440, 1280, 1024, 768, 390 and 360 px. Only About code may change; the Navbar, Footer, global CSS, motion configs, Home, Services, Work and Contact stay as they are.

**Fixed.** The "Code on GitHub" links in Featured projects were 131 x 23 px, under the 24 px minimum target size (WCAG 2.5.8). `about-projects.module.css` now gives `.links a` a `min-block-size` of 1.5 rem; the row grows by 1 px and nothing else moves. This was the only real defect found.

**Checked and left alone.**
- No horizontal overflow at any of the six widths, nothing positioned off screen, no text spilling out of its box, no console errors or warnings.
- Heading metrics match the reference exactly (h2 64 px / 65.28 / -2.88 px / 600; hero 81.96 px; closing section 90.16 px), section padding is 120 px top and bottom on every section, hover transitions are 0.25 s (logos, links) and 0.3 s (buttons) with the site's own easing. Section heights match where the content matches (Websites 602 px, Why 925 px); Tools is 6 px shorter, Education is shorter because it has three certificates instead of five, and the closing section is shorter on purpose (smaller bottom padding).
- At 360 px the "Learning, building / and moving / forward." heading ends on one word. The shared type scale cannot be changed here and the line stays inside the screen, so it is left as it is.
- The three "View" links in the Introduction draw their focus ring on the whole card (`::after`), so the link itself shows `outline: none` by design; the ring is visible when tabbing.
- `footer-fill.webp` appears as "not loaded" only in the copies of the Footer image that are hidden at the current width (lazy, `display: none`); the visible copy loads. Footer code is untouched.
- Lighthouse /about: desktop 100 / 100 / 100 (performance, accessibility, best practices), mobile 98-99 / 100 / 100, CLS 0. The SEO score is 66 only because the page is still `noindex` (`is-crawlable`), which is intentional until the page is approved.

## Indexing

After the About page was merged, the `noindex` flag was removed from `/about`, `/work` and `/style-guide` (no page sets `robots` any more; `app/robots.ts` already allows everything). The earlier notes above that say the page stays `noindex` describe the state during the phases. `app/sitemap.ts` still lists only `/` and `/contact`.
