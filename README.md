# Mohsin Raza: Portfolio

Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm lint
```

## Rebuild in progress

The site is being rebuilt one phase at a time. See [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)
for the phases and [DESIGN_REFERENCE.md](./DESIGN_REFERENCE.md) for the design values.

Done so far: design foundation, logo and navigation (Phase 1), the hero (Phase 2), the tool strip, statement and services (Phase 3), and Selected work (Phase 4). `/style-guide` shows the
colours, type, buttons and logo.

## Structure

```
app/                 routes, tokens (globals.css), favicons
components/
  brand/             logo mark, wordmark and their paths
  art/               the illustrations shared by the hero and the project cards
  hero/              headline, card fan, floating labels, background
  home/              tool strip, statement, service cards and their artwork
  work/              Selected work: project cards and their scroll assembly
  layout/            header, desktop pill nav, mobile menu
  motion/            word reveal, fade-up, reduced-motion switch
  ui/                button, eyebrow pill
data/                your content (site.ts, projects.ts, showcase.ts)
lib/                 motion values and small helpers
public/brand/        logo files for use outside the site
```

Name, email, links and nav items live in `data/site.ts`.

## Adding a project

1. Add it to `projects` in `data/projects.ts` (pick an illustration with `art`, or set `image` to a screenshot).
2. To show it on the home page, list its slug in `data/showcase.ts`.

Made-up examples go in `samples`, not `projects`. They are labelled "Sample design" on the page and are not counted.
