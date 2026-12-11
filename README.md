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

Done so far: design foundation, logo and navigation (Phase 1), the hero (Phase 2), the tool strip, statement and services (Phase 3), Selected work (Phase 4), the numbers bento with the technology toolkit (Phase 5), the work process with the oversized statement (Phase 6), and the final call-to-action with the footer (Phase 7). `/style-guide` shows the
colours, type, buttons and logo.

## Structure

```
app/                 routes, tokens (globals.css), favicons
components/
  brand/             logo mark, wordmark and their paths
  art/               the illustrations shared by the hero and the project cards
  hero/              headline, card fan, floating labels, background
  home/              tool strip, statement, services, numbers bento, toolkit, process, big type and final CTA
  work/              Selected work: project cards and their scroll assembly
  layout/            header, desktop pill nav, mobile menu, footer and the large name
  motion/            word reveal, fade-up, pop-in (plain CSS), reduced-motion switch, off-screen pause
  ui/                button, eyebrow pill
data/                your content (site.ts, projects.ts, showcase.ts, toolkit.ts, process.ts)
lib/                 reveal-on-scroll and other small helpers
scripts/             build-assets.py: makes the small font and the footer name outlines
public/brand/        logo files for use outside the site
public/type-fill.webp the picture shown inside the oversized words
public/wordmark-fill.webp the project artwork moving inside the name in the footer
```

Name, email, WhatsApp number, location, social links and nav items live in `data/site.ts`. A detail you leave
empty is simply not shown; set `showPlaceholders` to `true` while you work to see "Add your ..." boxes in the footer
instead.

## Keeping it fast

- Entrances are CSS (`data-reveal`, switched on by `lib/use-reveal.ts`), so they run smoothly while scripts load.
- Framer Motion is only used for scroll-linked movement and is loaded in its small form: write `m.div`, not `motion.div`.
- Looping animations stop in sections that are off screen.
- The footer name is an outline file. If the name changes, edit and run `scripts/build-assets.py`.

## Adding a project

1. Add it to `projects` in `data/projects.ts` (pick an illustration with `art`, or set `image` to a screenshot).
2. To show it on the home page, list its slug in `data/showcase.ts`.

The numbers bento counts from `projects` (see `data/numbers.ts`). The toolkit icons are listed in
`data/toolkit.ts`; logos come from the `simple-icons` package.

Made-up examples go in `samples`, not `projects`. They are labelled "Sample design" on the page and are not counted.
