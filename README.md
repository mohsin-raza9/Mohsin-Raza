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
public/footer-fill.webp the glossy teal artwork moving inside the name in the footer (made by scripts/make-footer-fill.py)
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

## Contact form

The form on `/contact` is public: no account, login or session. It posts to `app/api/contact/route.ts`, which
checks the data on the server (Zod), guards against spam (hidden trap field, per-visitor rate limit, duplicate
check, same-site check) and sends the enquiry with [Resend](https://resend.com). A visitor sees "sent" only after
Resend accepted the email; if it is not set up or fails, the form says so and keeps what was typed.

To make it send email:

1. Create an API key at resend.com/api-keys.
2. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`
   (never commit `.env.local`). On Vercel, add the same three names under Project Settings, Environment Variables,
   then redeploy.
3. Sender: until a domain is verified in Resend, leave `CONTACT_FROM_EMAIL` empty. Resend's test sender then
   delivers only to the email address of your own Resend account, so set `CONTACT_TO_EMAIL` to that address while
   testing. To receive enquiries on another address, verify a domain in Resend and use a sender on it.

The options (services, budget ranges, timelines), the FAQ and the "what happens next" steps are in `data/contact.ts`.
`pnpm test` runs the backend tests (validation, spam guards, email text, delivery failures) with a fake mailer.
The in-memory limits are per server instance on a serverless host; add a firewall rate-limit rule there for more.

### Cookie notice

The notice above the form (`components/contact/CookieNotice.tsx`) saves the visitor's choice in their own browser
(`localStorage`, key `mr-cookie-consent-v1`), never on a server. Its wording and the settings text are in
`cookieCopy` in `data/contact.ts`. The site loads no analytics or marketing scripts today. If you add one later,
read `readConsent()` from `lib/consent.ts` first and load the script only when `analytics` or `marketing` is `true`.
There is no privacy page yet, so the "privacy notice" link opens the cookie settings instead. Add a page and point
the link at it when you have one.
