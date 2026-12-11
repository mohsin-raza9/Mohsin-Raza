# Mohsin Raza: Portfolio

Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm lint
```

## Make it yours

All content lives in `data/`. You do not need to touch components for text changes.

| What                                             | File               |
| ------------------------------------------------ | ------------------ |
| Name, headline, quote, email, links, booking URL | `data/site.ts`     |
| Projects and case studies                        | `data/projects.ts` |
| Services, process, toolkit, experience, marquee  | `data/content.ts`  |

- **Booking link:** set `bookingUrl` (Cal.com, Calendly). Until then, "Book a call" opens an email.
- **LinkedIn:** add the URL in `socials`. Links with an empty URL stay hidden.
- **Your photo:** put it in `public/` and set `photo: "/me.jpg"`.
- **3D renders or screenshots:** put them in `public/renders/` and set `image` on a project.
- **Custom domain:** set `NEXT_PUBLIC_SITE_URL` so the sitemap and social previews use it.

## Structure

```
app/                      routes
  page.tsx                home
  projects/               all projects, filter by status
  case-studies/[slug]/    one page per project
  about/  contact/
  layout.tsx  globals.css  sitemap.ts  robots.ts
components/
  layout/                 Navbar, Footer, CtaPanel, PageHeader, Logo
  home/                   Hero, HeroScene, FloatingTags, Showcase, Marquee, Services,
                          SelectedWork, Highlights, Toolkit, Process
  iso/                    isometric drawing kit and project scenes
  ui/                     Button, Reveal, TiltCard, CopyEmailButton, badges, tags
  projects/  contact/     page-specific pieces
data/                     your content
lib/                      small helpers
public/renders/           drop your own images here
```

## Motion

| Effect                       | Where                                    |
| ---------------------------- | ---------------------------------------- |
| Sticky stacking cards        | `components/home/SelectedWork.tsx`       |
| Scroll reveal                | `components/ui/Reveal.tsx`               |
| 3D pointer tilt              | `components/ui/TiltCard.tsx`             |
| Marquee, bobbing tags, pulse | CSS keyframes in `app/globals.css`       |
| Conveyor in the hero         | `components/home/HeroScene.tsx`          |
| Copy email feedback          | `components/ui/CopyEmailButton.tsx`      |

With "reduce motion" turned on in the operating system, ambient animations stop, cards do not
scale and the marquee becomes a static list.

## Design

Cobalt `#2d45e0`, ink `#141b41`, marigold `#ffb000`, mint `#3dd6a5`, coral `#ff6a55`, paper `#edf0f7`.
Bricolage Grotesque for headings, Instrument Sans for text (both self-hosted).

## Branches

- `main`: what gets deployed.
- `develop`: finished work waiting to go to `main`.
- `feature/*` and `fix/*`: one piece of work each, merged into `develop`.

## Deploy

Import the repository in Vercel. It detects Next.js and pnpm, so no settings are needed.
