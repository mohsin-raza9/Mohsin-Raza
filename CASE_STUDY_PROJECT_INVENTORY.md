# Case study project inventory

What is actually on record for each of Mohsin's projects, so the case study detail pages are written from facts and nothing else. This is analysis only: nothing on the site changes.

Sources, in the order they were trusted:

1. `data/projects.ts` (name, summary, category, status, stack, links, problem, what was built).
2. `data/case-studies.ts` and `data/work.ts` (project type, kind of project, card headline and highlight).
3. The repositories' own READMEs where they exist (Transport Hub's was read from the local clone; the GameVerse, MugiSub and OIBSIP READMEs were read earlier, Telemetry has none).
4. A live check on 13 Dec 2026 where a web address exists.

Nothing is taken from Ali's personal data, from the `mohsin-raza9` profile README, or from the reference sites. Where something is not written down it is listed under "Still missing", and it stays out of the page until Mohsin supplies it.

## 1. At a glance

| # | Project | Slug | Category | Type | Status on record | Live URL | GitHub | Kind on record |
|---|---|---|---|---|---|---|---|---|
| 1 | Fitness Calculator | `fitness-calculator` | SEO | SEO website | **Live** (site loads, checked 13 Dec 2026) | yes | yes (fork) | Team |
| 2 | Tax Calculator | `tax-calculator` | Web Applications | Web app | In progress | none | yes (fork) | Team |
| 3 | APPNA | `appna` | Web Applications | Web app | In progress | none | yes (fork) | Team |
| 4 | Transport Hub | `transport-hub` | Web Applications | Web app | In progress | none | yes | Team (Final Year Project) |
| 5 | MugiSub | `mugisub` | Web Applications | Web app | In progress | none | yes | Team |
| 6 | GameVerse | `gameverse` | Web Applications | Web app | In progress | none | yes | not set |
| 7 | Python Desktop Tools | `python-tools` | Desktop Apps | Desktop app | Completed | none | yes | Internship |
| 8 | Telemetry Data Unifier | `telemetry` | AI & Automation | Data automation | Completed | none | yes | not set |
| 9 | Email Spam Detection | `spam-detection` | AI & Automation | Machine learning app | Completed (demo down) | recorded, not working | none | not set |
| 10 | House Price Predictor | `house-price` | AI & Automation | Machine learning app | Completed (demo down) | recorded, not working | none | Personal |

(The order is the order of the cards on `/case-studies`.)

Totals: 10 projects. 1 live site that loads. 8 repositories. 3 web addresses recorded, of which 2 (the Streamlit demos) did not start on 11 Dec 2026 and could not be re-checked on 13 Dec.

Two design samples in `data/projects.ts` (`sample-store`, `sample-cafe`) are not projects and get no case study. The private repositories (`CS50-Python`, `portfolio_fyp`) are not projects either.

### Images

- **No screenshot or photograph exists for any project today.** `public/` holds only the logos and two fill textures. No project has an `image` field.
- Every project already has an illustration drawn in code (`components/art`, one inline SVG per name): `fitness`, `tax`, `members` (APPNA), `subtitles`, `game`, `toolkit`, `telemetry`, `spam`, `house`. Transport Hub has its own drawing, `components/about/TransportArt.tsx` (a map, a route and a bus). These are what the detail pages would use as hero images, as the listing cards already do.
- Two real screenshots existed for a short time (`public/about/projects/fitness-calculator.webp` and `tax-calculator.webp`, added in About phase 4, commit `61516c1`, removed in phase 5, commit `b334950`). They can be restored from git history if wanted.
- If Mohsin supplies real screenshots, the `image` field on a project (4:3 `.webp` in `public/`) replaces the illustration automatically; the listing card and the Work card already support it.

### What the live check found (13 Dec 2026)

- `fitcalculato.com`: loads. Title "Free Cardio & Endurance Calculators | Zone 2 & VO2 Max Tools"; tools are a Zone 2 Heart Rate Calculator and a VO2 Max Calculator; guides include "How to Calculate Zone 2 Heart Rate", "What Is Zone 2 Training?" and "Zone 2 Heart Rate by Age".
- Both Streamlit demos: could not be opened from here (the page would not fetch). The last known state is the failure on 11 Dec 2026, so they stay marked "Completed", with no "Visit site" button, exactly as the Work page does today.
- GitHub pages could not be re-read on 13 Dec: the fetch service was rate-limited for github.com. Nothing here depends on those pages beyond what `data/projects.ts` already records.

## 2. Per project

Each entry lists only what is on record. "Still missing" is the work to do before the page can be finished.

### 1. Fitness Calculator

| Field | Value |
|---|---|
| Slug | `fitness-calculator` |
| Category / type | SEO / SEO website |
| Status | Live. Verified: the site loads (13 Dec 2026). |
| Kind | Team project (`data/projects.ts` note) |
| Main problem | People search for a Zone 2 or VO2 max calculator and want the tool and a clear explanation on the same page. |
| Solution (what Mohsin did) | Set canonical URLs across the pages and corrected the sitemap entry for the Zone 2 calculator. Moved the calculators under their own `/calculators` route. Built out the long-form guide and images under the VO2 max calculator. Fixes to the FAQ and category pages. |
| Technologies | Next.js, React, TypeScript, Tailwind CSS, SEO |
| Images | Illustration `fitness` (orange). An older real screenshot exists in git history. |
| Live URL | https://fitcalculato.com/ |
| GitHub | https://github.com/mohsin-raza9/fitcalculato (a fork) |
| Card highlight on record | "Calculators with guides: canonical URLs, sitemap fix and long-form guides" |
| Still missing | Any measured result (indexed pages, rankings, traffic): none is written down, so none is shown. The period he worked on it. How many people were on the team and what they built. Whether to restore the old screenshot. |

### 2. Tax Calculator

| Field | Value |
|---|---|
| Slug | `tax-calculator` |
| Category / type | Web Applications / Web app |
| Status | In progress. Not confirmed live from here (the data says so in a comment). |
| Kind | Team project |
| Main problem | Working out take-home pay means applying each fiscal year's tax bands by hand, and a raise or a new job part-way through a year makes it harder. |
| Solution | Rebuilt the calculator screen in a new design, as a single-year and a multi-year version. Added the multi-year calculator page with its own FAQ. Fixed the income tax calculation. Added unit tests for the tax engine and the number formatting. |
| Technologies | Next.js, React, TypeScript, Recharts |
| Images | Illustration `tax` (pink). An older real screenshot (running app) exists in git history. |
| Live URL | none recorded |
| GitHub | https://github.com/mohsin-raza9/TaxCaclculator (a fork; the repository name has that spelling) |
| Card highlight on record | "Multi-year calculator: single-year and multi-year versions, unit tested" |
| Still missing | Whether it is live and at which address. Whether the charts and the PDF report (listed in the project summary) were built by Mohsin or by the team; the "what I did" list does not claim them. Period of work. |

### 3. APPNA

| Field | Value |
|---|---|
| Slug | `appna` |
| Category / type | Web Applications / Web app |
| Status | In progress |
| Kind | Team project |
| Main problem | An organisation needs one place for its members, roles, committees and meetings, and only the right people should get in. |
| Solution | Built the sign-in system on the FastAPI side: registration, login, refresh tokens and logout. Email verification, password reset and change password, with emails sent from the back end. A token blacklist so a logged-out session cannot be reused, and account status checks. (The member, committee and meeting features and the dashboard were built by the team.) |
| Technologies | Next.js, Python, FastAPI, PostgreSQL |
| Images | Illustration `members` (cyan). |
| Live URL | none recorded |
| GitHub | https://github.com/mohsin-raza9/APPNA (a fork) |
| Card highlight on record | "Secure sign-in: registration, login, refresh tokens and logout" |
| Still missing | Which organisation it is for and whether it is for a client (not recorded; the page must not say). Whether it is deployed. Period of work. A screenshot. |

### 4. Transport Hub

| Field | Value |
|---|---|
| Slug | `transport-hub` |
| Category / type | Web Applications / Web app |
| Status | In progress (an assumption marked in the code, not confirmed) |
| Kind | Team project, built as a Final Year Project (from the repository README) |
| Main problem | A transportation hub needs route maps, sign-in and the right dashboard for each kind of user in one place. |
| Solution | **Not on record for Mohsin.** The only line on record is "Team project: built as a Final Year Project." What the platform does comes from the README, not from Mohsin's own account: Google Maps route and location views (`@vis.gl/react-google-maps`), sign-in with Google or email (`better-auth`), transactional emails (Resend), PostgreSQL with Prisma, state with Zustand, validation with Zod, toasts with Sonner. The source has route groups for `(user)` (book, rides, saved places, payment, profile, support, dashboard), `(driver)`, `(admin)` and an `auth` area with sign-up, log-in, onboarding, driver and waiting pages. |
| Technologies | Next.js, TypeScript, Prisma, PostgreSQL, Google Maps (README also lists React 19, Tailwind CSS v4, DaisyUI v5, Zustand, Zod, Resend, better-auth) |
| Images | Own drawing `TransportArt` (blue). No screenshot. |
| Live URL | none recorded |
| GitHub | https://github.com/mohsin-raza9/transport-hub1 (the README's clone address points at a different organisation's repository; this one is Mohsin's copy) |
| Card highlight on record | "Role-based dashboards: separate areas for users, drivers and admins" |
| Still missing | **What Mohsin built, in his words.** Whether it is finished. Whether it is deployed. The university and year. The local clones are one-commit snapshots, so they do not show who wrote which part. Without his contribution list the page can describe the platform but cannot claim a role. |

### 5. MugiSub

| Field | Value |
|---|---|
| Slug | `mugisub` |
| Category / type | Web Applications / Web app |
| Status | In progress |
| Kind | Team project |
| Main problem | Subtitles are easier to find when they are filed by show, season and episode. |
| Solution | Started the front end and built the sidebar and responsive layout. Built the admin panel for adding shows and news. (Accounts and the database layer were built together in the same repository.) |
| Technologies | Next.js, TypeScript, Prisma, PostgreSQL |
| Images | Illustration `subtitles` (red). |
| Live URL | none recorded in the site's data. The repository's GitHub page may list one; it could not be re-read (rate limit), so none is used. |
| GitHub | https://github.com/mohsin-raza9/MugiSub |
| Card highlight on record | "Admin panel: for adding shows and news" |
| Still missing | Live address, if any. Who else built it. The repository README is the default Next.js template, so it adds nothing. A screenshot (needs the database and external assets to run). |

### 6. GameVerse

| Field | Value |
|---|---|
| Slug | `gameverse` |
| Category / type | Web Applications / Web app |
| Status | In progress |
| Kind | **not set** (single author in the repository, which suggests Personal, but that is not a statement from Mohsin) |
| Main problem | A game library gets hard to browse quickly. Players need to find something to play in a few taps. |
| Solution | Home sections for featured, top pick, action and racing games, plus continue playing. Header, sidebar and mobile navigation. Game data kept in one typed file, so adding a game is one entry. |
| Technologies | Next.js, React, TypeScript, Tailwind CSS |
| Images | Illustration `game` (green). |
| Live URL | none recorded in the site's data. The repository's GitHub page may list one; it could not be re-read (rate limit), so none is used. |
| GitHub | https://github.com/mohsin-raza9/GameVerse |
| Card highlight on record | "Continue playing: featured, top pick, action and racing sections" |
| Still missing | Kind (Personal, Team or Freelance). Live address, if any. The README is the default Next.js template. Period of work. |

### 7. Python Desktop Tools

| Field | Value |
|---|---|
| Slug | `python-tools` |
| Category / type | Desktop Apps / Desktop app |
| Status | Completed |
| Kind | Internship (the Oasis Infobyte Python Programming Internship, confirmed by the repository README) |
| Main problem | The Oasis Infobyte Python internship asked for working tools with a real interface and stored data. |
| Solution | BMI calculator with input checks, multiple users, SQLite history and trend charts. Password generator with strength options, clipboard copy and history. Client and server chat app using sockets, with separate rooms and saved messages. |
| Technologies | Python, Tkinter, SQLite, Matplotlib |
| Images | Illustration `toolkit` (yellow). |
| Live URL | not applicable (desktop programs) |
| GitHub | https://github.com/mohsin-raza9/OIBSIP |
| Card highlight on record | "Three desktop tools: Tkinter interfaces, SQLite storage and a socket chat" |
| Still missing | Internship dates. Screenshots of the three tools (none exist; the tools can be run and captured if wanted). |

### 8. Telemetry Data Unifier

| Field | Value |
|---|---|
| Slug | `telemetry` |
| Category / type | AI & Automation / Data automation |
| Status | Completed |
| Kind | **not set** |
| Main problem | Two kinds of devices sent the same readings in different shapes, so they could not be compared. |
| Solution | One converter for each source format, both producing the same output. ISO 8601 times converted to milliseconds, and location strings split into parts. Unit tests that compare the output with the expected result. |
| Technologies | Python, JSON, unittest |
| Images | Illustration `telemetry` (blue). |
| Live URL | not applicable |
| GitHub | https://github.com/mohsin-raza9/Standardizing-Telemetry-Data (no README) |
| Card highlight on record | "Unified data format: times in milliseconds, locations split into parts" |
| Still missing | Kind, and where the task came from (internship, course or own project): the repository has no README to say. Period of work. |

### 9. Email Spam Detection

| Field | Value |
|---|---|
| Slug | `spam-detection` |
| Category / type | AI & Automation / Machine learning app |
| Status | Completed. The Streamlit demo failed to start on 11 Dec 2026; `data/projects.ts` says to set it back to "Live" once it runs again. |
| Kind | **not set** |
| Main problem | Spam and real mail can look alike at a glance. A trained model can sort a message in a moment. |
| Solution | Prepared the text data with pandas. Trained a classifier with scikit-learn. Put the model behind a Streamlit app so it runs in the browser. |
| Technologies | Python, scikit-learn, pandas, Streamlit |
| Images | Illustration `spam` (purple). |
| Live URL | https://email-classifier-1-n48kyj4vgqmhrxmedx8zrb.streamlit.app/ (recorded; not working on 11 Dec; not re-checked) |
| GitHub | none recorded |
| Card highlight on record | "Automated classification: scikit-learn model in a Streamlit app" |
| Still missing | Kind. A repository address (none is recorded, so no GitHub button). The dataset used and how accurate the model is: neither is written down, so no accuracy figure is shown. Whether the demo works again. |

### 10. House Price Predictor

| Field | Value |
|---|---|
| Slug | `house-price` |
| Category / type | AI & Automation / Machine learning app |
| Status | Completed. The Streamlit demo failed to start on 11 Dec 2026 (same note as above). |
| Kind | Personal (it is part of Mohsin's "100 Machine Learning projects" series, per the project data) |
| Main problem | A first price estimate usually means asking around. A model trained on past data gives a starting point. |
| Solution | Trained a regression model with scikit-learn. Built a Streamlit form that sends the inputs to the model and shows the estimate. Part of my 100 Machine Learning projects series. |
| Technologies | Python, scikit-learn, pandas, Streamlit |
| Images | Illustration `house` (teal). |
| Live URL | https://house-price-predictor-manknshbx9uja9jagw8s5a.streamlit.app/ (recorded; not working on 11 Dec; not re-checked) |
| GitHub | none recorded |
| Card highlight on record | "Price prediction: regression model with a Streamlit form" |
| Still missing | A repository address. The dataset and the model's accuracy (not written down). Whether the demo works again. |

## 3. What the whole set can and cannot support

| Reference element | Can it be filled with real data? |
|---|---|
| Breadcrumb "Case studies / Project" | Yes, from the slug and name. |
| Chips: type, kind, status | Yes, for all ten (kind is missing for three). |
| Chip: country | No. No project has a country recorded. Hidden. |
| Chip: year | No. No project has a year recorded. Hidden. |
| Chip: "Full-stack developer" role | Not as a title. Mohsin's role is described by what he built, not by a job title. |
| Heading "How I ..." | Yes, already written for the listing. |
| "From X → Y" line | Needs a short before and after for each project. They can be cut from the recorded problem and the card's solution line, but they are new wording and need his approval. |
| Hero image | Illustration for all ten. Real screenshots for none. |
| Live site button | Only Fitness Calculator qualifies today. |
| GitHub button | Eight projects. (The reference has none; the site needs it because most projects have only code.) |
| The problem | Yes, from the recorded problem. There are no client quotes anywhere, so there is no quotation and no attribution. |
| Numbered steps | Yes for nine projects (3 or 4 recorded build lines each). Transport Hub has none for Mohsin. |
| Result | No measured results exist for any project. A result can only state facts (what exists now, how many parts were built, its status). |
| Lesson | Not on record for any project. Needs Mohsin's words or his approval of a draft. |
| Technology pills | Yes, from the project's stack. |
| CTA, previous / next, tagline | Yes. |
