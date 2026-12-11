# Design reference

Analysis of https://laiba-babar.vercel.app/ for the Mohsin Raza portfolio rebuild.
Captured 11 December 2026 in Chrome at 1366 × 543 (desktop) and 390 px wide (mobile).

How to read the **Source** notes:

- **Seen**: watched or measured in the browser.
- **Code**: read from the site's shipped CSS/JavaScript, not separately watched.

## 1. Summary

- White page. Near-black ink. Colour comes almost entirely from the card artwork and small floating tags.
- One typeface (Inter Tight), very tight letter-spacing on headings.
- Headings are often two-tone: ink first, light grey for the second half.
- Large radii, soft long shadows, thin grey hairlines.
- Motion is the personality: a fan of cards, cards that assemble on scroll, floating tags and giant moving text.

**Stack found:** Next.js (App Router), Tailwind CSS v4 plus hand-written component CSS, Motion (Framer Motion), Inter Tight through `next/font`.

**Animated card templates:** none found. The card effects are custom components built on Motion. No GSAP or smooth-scroll library is in use (native `scroll-behavior: smooth`).

**No sticky stacking cards on the home page.** The "stack" in Selected work is a scroll-linked assembly: cards start offset and overlapping, then settle into a grid. Only the header is sticky (plus the filter bar on `/projects`).

## 2. Visual design system

### 2.1 Colour tokens

| Token | Value | Use |
|---|---|---|
| white | `#ffffff` | page background, cards |
| panel | `#f5f5f3` | grey cards, grey bands |
| panel-2 | `#ededea` | image placeholder |
| line | `#e6e5e2` | hairlines, borders |
| line-2 | `#d6d5d1` | stronger borders, outline text |
| ink | `#0b0b0b` | text, primary button, nav, CTA, footer |
| soft | `#3a3a38` | secondary text |
| mute | `#6e6d6a` | body copy |
| faint | `#a3a29e` | second half of two-tone headings |
| on-dark / on-dark-mute | `#ededeb` / `#9c9b97` | text on ink |
| blue | `#2f6bff` | glow, tags, focus ring |
| green | `#16a34a` | status dot, tags |
| orange | `#ff5a1f` | glow, tags |
| yellow | `#ffc93c` | tags, "in progress" dot |
| pink | `#ff4f9a` | tags |
| purple | `#6b4cff` | tiles |

### 2.2 Gradients and glows

- Hero: a blue circle (520 px, opacity .14) upper left and an orange circle (460 px, opacity .12) lower right, both blurred 120 px. They drift 60 px right and 40 px up over 14 s, then reverse. (Code)
- CTA panel: a conic gradient (blue → pink → orange → yellow → green → blue), 560 px, blurred 120 px, opacity .35, rotating once every 18 s. (Code)

### 2.3 Shape and depth

| Element | Radius | Shadow |
|---|---|---|
| Content card | 22 px | none at rest; large soft shadow on hover |
| Card image | 15 px | none |
| Button | 12 px (header: 10 px) | `inset 0 1px #ffffff2e, 0 6px 14px -8px #0009` |
| Hero fan card | 20 px (mobile 14 px) | `0 30px 50px -24px #00000059` |
| Floating tag | 14 px | `0 14px 26px -14px #00000073` |
| CTA panel | 28 px | none |
| Process card | 20 px | none |
| Eyebrow pill | 999 px | none, 1 px border |

## 3. Typography

Inter Tight, weights 400, 500, 600, 700. Body 16.5 px, line-height 1.6, tracking −.005em.
All headings: 600, line-height 1.02, tracking −.045em, balanced wrapping.

| Role | Size | Other |
|---|---|---|
| Hero H1 | `clamp(42px, 6vw, 84px)` | line-height .98, tracking −.055em, max 13ch |
| Section H2 | `clamp(36px, 4.8vw, 64px)` | two-tone |
| Statement | `clamp(30px, 4.2vw, 58px)` | line-height 1.18, max 22ch |
| CTA H2 | `clamp(40px, 5.6vw, 80px)` | line-height .98 |
| Hero sub-text | `clamp(16px, 1.4vw, 18.5px)` | mute, max 46ch |
| Stat number | `clamp(28px, 2.6vw, 38px)` | tabular figures |
| Bento number | `clamp(52px, 5.6vw, 84px)`; large tile `clamp(90px, 10vw, 170px)` | line-height .9 |
| Giant scroll text | `clamp(110px, 24vw, 380px)` | 700, line-height .84, tracking −.07em |
| Footer name | `clamp(80px, 17vw, 260px)` | 700; 22vw on phones |
| Card title | 22–26 px | tracking −.045em |
| Eyebrow label | 12.5 px | 500, sentence case |

Hero line break at desktop: two centred lines of roughly equal width. At 390 px: three lines.

## 4. Layout rules

- Container: max 1240 px, 20 px side padding.
- Section vertical padding: `clamp(72px, 9vw, 120px)`.
- Hero has two thin vertical lines at the edges of a 1200 px column.
- Section header: either two columns (heading left, short text right, bottom-aligned) or centred (eyebrow, heading, text).
- Every section heading has an eyebrow pill with a green dot above it.

## 5. Home page, section by section

Heights measured at 1366 px width.

| # | Section | Height | Background |
|---|---|---|---|
| 1 | Header | 73 | translucent white |
| 2 | Hero with fan, quote and stats | 1049 | white with glows |
| 3 | Logo strip | 113 | white, hairlines |
| 4 | Statement | 567 | white |
| 5 | Services | 525 | white |
| 6 | Selected work | 1454 | panel |
| 7 | By the numbers (bento) | 1116 | white |
| 8 | Toolkit | 800 | panel |
| 9 | Process | 647 | white |
| 10 | Giant scroll text | 796 | white, hairlines |
| 11 | CTA panel | 661 | ink panel on white |
| 12 | Footer | 690 | ink |

### 5.1 Header (Seen)
Sticky, 72 px, white at 82% with 16 px backdrop blur, 1 px bottom border. Three columns:
logo (36 px mark, lowercase name 17 px, role 11.5 px) · centred **black pill nav** (radius 12, padding 4, links 14 px; the active link sits on a white pill) · black "Book a call →" button.
Below 940 px: logo and a 44 px menu button; the menu opens downward with 28 px links (menu opening: Code).

### 5.2 Hero (Seen)
Centred stack: availability pill → H1 → sub-text → primary and outline buttons → **card fan** → footer row.

- Stage 440 px tall. Eight portrait cards, 196 × 250, each a full-bleed illustration with a coloured frame.
- Four floating handle tags around the fan (green, yellow, orange, blue), each with a small pointed tail.
- Footer row after a hairline: pull quote on the left, four stats on the right separated by vertical lines.

### 5.3 Logo strip (Seen)
Small label on the left, endless row on the right with faded edges. Each item: 22 px coloured letter square plus name, 20 px semibold, 34 px gaps.

### 5.4 Statement (Seen)
One large centred sentence with **three small image chips set inline** between the words (1.7em × 1.05em). The last clause is faint grey. Two floating tags sit at the sides.

### 5.5 Services (Seen)
Four grey cards (padding 10): 4:3 image, title, two or three lines of text, white tag chips.

### 5.6 Selected work (Seen)
Two-column header. 3 × 2 grid, 18 px gap. White cards: 4:3 image inset 8 px, a row with category and status dot, title, one-line description, and a round arrow button over the image corner. Centred outline button "See all N projects" below.

### 5.7 Bento (Seen)
Centred header, then 4 columns of 200 px rows, 14 px gap:

```
a a b c
a a d d
e f g g
```

a: ink tile, huge number, tilted image off the top-right · b: white bordered number · c: grey with small black chips · d: full image with caption · e: purple · f: blue · g: white bordered number with unit.

### 5.8 Toolkit (Seen)
Heading in the middle of a 560 px canvas. **Fourteen icon tiles** (54–64 px, brand colours, name below): six along the top, one at each side, six along the bottom. No filter buttons.

### 5.9 Process (Seen)
Two-column header. Five equal grey cards, minimum 230 px: number badge at the top, title and text at the bottom. No progress line.

### 5.10 Giant scroll text (Seen)
Two huge lines wider than the screen. The first is **filled with an illustration** (text clipping), the second is a 1.5 px outline. A small caption row sits underneath.

### 5.11 CTA panel (Seen)
Ink rounded panel, two columns bottom-aligned. Left: green-dot label and large heading with a grey last word. Right: short text, email with Copy button over a hairline, white button. Two thin concentric circles top right and the rotating colour blob behind.

### 5.12 Footer (Seen)
Ink. Three columns (logo and two-tone line · pages · elsewhere), hairline, **the full name as giant text filled with a strip of artwork**, then copyright and credit.

## 6. Animation specification

Shared easing `cubic-bezier(.22, 1, .36, 1)`. Shared spring: stiffness 260, damping 22.

### 6.1 On load and on entering the screen

| Effect | Values | Source |
|---|---|---|
| Heading words | from opacity 0, y .5em, blur 10 px; .9 s; 50 ms per word; once at 40% visible | Seen |
| Hero sub-text and buttons | fade up 24 px, 1 s, delays .35 s and .5 s | Code |
| Card fan opening | each card springs (120 / 14) from the centre; delay .45 s + .07 s × index; scale .7 → 1 | Code |
| Services and process cards | fade up 46 px, 1 s, 90 ms stagger, once | Seen (start state) |
| Inline image chips | from scale 0, −14°; spring 140 / 12 | Seen (start state) |
| Count-up numbers | 1.5 s ease-out, once at 60% visible | Code |

### 6.2 Card fan geometry

For card `i` of 8, let `h = i − 3.5`:

- x = `h × 126px` (phone: 62)
- y = `h² × 7px` (phone: 5)
- rotation = `h × 5°`
- stacking order is highest in the middle

### 6.3 Linked to scroll

All are smoothed with a spring (120 / 30, mass .4) except the two text effects.

| Effect | Behaviour | Source |
|---|---|---|
| Fan spread | as the hero leaves, x grows up to ×1.32 and cards lift up to 70 px (desktop only) | Seen |
| Work cards assemble | from the grid's top at the screen bottom to its top at 20% of the screen: each card travels from its own offset and rotation, scale .72 → 1; shadow fades | Seen |
| Bento fly-in | same trigger; each tile from its own offset (up to 340 px, ±18°), scale .88 → 1 | Seen |
| Giant text | line 1 moves from 30% to −30%; line 2 from −50% to 10% | Seen |
| Footer name | drifts from 8% to −8% | Seen |

Work card start offsets (x, y, rotation), in grid order:
(120, 40, −9°) · (−136, 80, −6°) · (−392, 120, −3°) · (570, −298, 0°) · (314, −258, 3°) · (58, −218, 6°)

Bento start offsets:
(−260, 180, −14°) · (200, −160, 16°) · (320, 120, −10°) · (260, 260, 9°) · (−300, 220, 12°) · (−120, 300, −18°) · (180, 340, −7°)

The user's full-page screenshot caught these two sections part-way through. The scattered look is a passing state, not the layout.

### 6.4 Continuous

| Effect | Values | Source |
|---|---|---|
| Floating tags | up 12 px and tilt ±3°, 5.5 s loop, staggered | Seen |
| Toolkit tiles | up 12 px, 6 s loop, staggered | Code |
| Logo strip | half its width every 38 s; pauses on hover | Seen (pause: Code) |
| Footer name fill | artwork pans left to right and back, 20 s | Seen |
| CTA blob, hero glows | see 2.2 | Code |

### 6.5 On hover and click

| Element | Response | Source |
|---|---|---|
| Fan card | lifts 26 px, scale 1.07, caption fades in | Seen |
| Fan stage | tilts with the mouse: ±10° sideways, ±8° up and down (mouse only) | Code |
| Nav | white pill slides to the hovered link, returns on leave | Code |
| Buttons | lift 2 px, arrow moves 4 px, press to .98 | Code |
| Service and work images | zoom to 1.06 over 1.2 s | Code |
| Work card arrow | rotates −45° and turns black | Code |
| Process card | turns ink with white text | Code |
| Toolkit tile | scale 1.15 | Code |
| Inline chip | scale 1.5 and straightens | Code |
| Logo | accent dot spins once | Code |
| Copy button | label shows "Copied" for 1.6 s | Code |

### 6.6 Reduced motion
Movement is switched off: tags still, marquee static, cards in final position, no scroll-linked travel. (Code, not tested with the system setting.)

## 7. Component rules

- **Eyebrow pill:** white, 1 px line border, 8 px green dot, 12.5 px label.
- **Buttons:** 48 px high; primary is ink with white text; secondary is white with a line-2 border. Arrow on forward actions.
- **Two-tone heading:** plain ink then faint grey. No italics.
- **Cards:** grey panel or white with hairline; image inset with its own smaller radius.
- **Floating tag:** solid brand colour, white text (ink on yellow), diamond tail.
- **Focus:** 2 px blue outline, 3 px offset.

## 8. Desktop and mobile behaviour

| Width | Change |
|---|---|
| ≤ 1000 | services and process: 2 columns |
| ≤ 980 | hero quote above stats; stats 2 × 2 |
| ≤ 940 | black nav replaced by menu button |
| ≤ 900 | work grid 2 columns and **assembly animation off**; bento 2 columns |
| ≤ 860 | CTA and footer: 1 column |
| ≤ 800 | section headers stack; toolkit becomes a wrapped grid under the heading |
| ≤ 760 | fan stage 330 px, cards 128 × 166, three tags; statement tags hidden |
| ≤ 700 | logo label above the strip |
| ≤ 560 | services and work: 1 column |
| ≤ 520 | process: 1 column |

Checked at 390 px by loading the site in a narrow frame, not on a physical phone.

## 9. Other pages

Reviewed at structure level (first screen and page outline). Each will get a detailed pass before it is built.

| Page | Structure |
|---|---|
| `/projects` | big heading beside a cascade of tilted cards · four counts · sticky filter chips · 3-column project grid · CTA |
| `/case-studies` | large left-aligned two-tone heading · filter chips · grid of 4:5 cover cards · CTA |
| `/case-studies/[slug]` | breadcrumb · fact chips · long headline · problem · what was done · result · lesson · stack · CTA |
| `/about` | centred hero with ID-style cards · problem statement · 30/60-day plan · results · sites built · reasons to hire · tools · education · dark CTA |
| `/contact` | hero with floating service tags · three quick-contact cards · embedded booking calendar with side notes · FAQ accordion |

## 10. Must reproduce

1. White page, Inter Tight, tight two-tone headings.
2. Black pill nav with the sliding white highlight.
3. Eight-card fan with four floating tags.
4. Word-by-word blur-in headings.
5. Statement with inline image chips.
6. Work cards that assemble on scroll (not sticky).
7. Bento fly-in with count-ups.
8. Floating toolkit tiles around the heading.
9. Giant image-filled and outline text moving in opposite directions.
10. Dark CTA with circles and rotating colour.
11. Footer name filled with artwork.

## 11. What will be Mohsin's own

The layout, spacing, type and motion follow the reference closely. These are not taken from it:

- illustrations and images
- logo mark
- headlines and body copy
- client names, numbers and testimonials
- personal details
- source code

The artwork carries much of the look, so Mohsin's set needs the same energy: flat, collage-style scenes, each on one saturated background. Sizes needed: portrait 825 × 1024, wide 1024 × 506, and one name strip about 3000 × 745.

## 12. Where the first build differed

| First build | Reference |
|---|---|
| Tinted background, cobalt identity | White, colour from artwork |
| Bricolage Grotesque and Instrument Sans | Inter Tight |
| Sticky stacking project cards | Cards assemble into a grid |
| Single isometric hero scene | Eight-card fan |
| Filterable toolkit | Floating icon tiles |
| Process with a progress line | Five plain cards |

## 13. Decisions made while building

| Topic | Reference | This site | Why |
|---|---|---|---|
| Typeface | Inter Tight | Geist | Asked for in the Phase 1 brief (Geist or Satoshi) |
| Nav items | Home, Projects, Case studies, About, Contact | Home, Services, Work, About, Contact | Phase 1 brief |
| Header button | Book a call | Let's Talk | Phase 1 brief |
| Mobile menu | Pushes the page down | Drops over the page | Anchor links such as Services stay accurate |
| Current page in mobile menu | Light grey text | Darker grey with a blue dot | Light grey text is hard to read |
| Heading letter spacing | −.045em, hero −.055em | −.04em, hero −.045em | Geist is wider than Inter Tight and the tighter values made letters touch |
| Hero background | White with a blue and an orange glow | Lavender, pale blue, cream and pink wash | Phase 2 brief |
| Headline entrance | Words blur in | Words rise and sharpen one after another | Asked for after Phase 3 |
| Floating tags | Client handles | Service names | Phase 2 brief |
| Hero footer row | Quote and four numbers | One line of text and three numbers counted from `data/projects.ts` | Phase 3 brief: verified numbers only |
| Fan artwork | Illustrations in a coloured mat | Original illustrations drawn in code, the same set as the project cards | Asked for after Phase 3, replacing the Phase 2 website screens |
| Logo strip | Client names | Tool names taken from the projects | No client list exists |
| Statement and cards background | White page, grey cards | Off-white band, white cards with a hairline | Phase 3 brief |
| Service cards | Image, title, text, tags (405 px) | The same, plus a footer line and arrow link (431 px) | Phase 3 brief asks for a footer |
| Statement chips and card artwork | Illustrations | Original flat art drawn in code | Own artwork |
| Hero fan height | 440 px | 472 px | Leaves the same gap above the footer row as the reference |
| Floating tag finish | Flat colour | Same four colours with a light top edge and a coloured glow | Asked for after Phase 3 |
| Work grid | Six equal 4:3 cards | The same: every card one size | Asked for after seeing the mixed sizes |
| Work cards | Category, title, line, arrow | Adds technologies and a "View project" link | Phase 4 brief |
| Work content | Client projects | Four real projects and two labelled samples (shop, café) | No real shop or business site yet |
| Work band | Off-white `#f5f5f3` | Sage off-white `#f1f4ee` | Phase 4 brief |
| Work assembly range | Screen bottom to 20% | 95% to 22% of the screen, with a closer starting stack | Our taller header would otherwise hide most of the stack |
| Numbers bento | Client figures ("7+", "15+", countries, years) | Counts from `data/projects.ts` and one fact from the telemetry code | Phase 5 brief: verified numbers only |
| Numbers imagery | Photographs of client work | The project illustrations, tilted and floating | Own artwork |
| Toolkit background | Off-white | Soft sage-green `#e7ede1` | Phase 5 brief |
| Toolkit icons | Its own stack (Shopify, Stripe, Flutter and more) | The fourteen tools in the Phase 5 brief | That stack belongs to the reference site |
| Process steps | Discover, Plan, Build, Launch, Support | Discover, Plan, Design, Build & Launch, Support, each with a small icon | Phase 6 brief |
| Giant text | Two lines: a photo-filled headline and an outlined list | The whole sentence on three lines (picture fill, solid with a teal echo, outline) over a moving outlined line | Phase 6 brief; it must not feel like a marquee |
| Giant text motion | Linear, opposite directions | Lines slide in from opposite sides, rest centred while readable, then part | So the sentence can be read |
| Giant text size | Set by screen width | Also limited by screen height | The sentence and its caption fit on one screen |
| Giant text picture | Photograph | Original glossy shapes (`public/type-fill.webp`) | Own artwork |
| Entrance speed | See section 5 | About a third quicker; headings are sharp before they finish moving; footer artwork loops left to right | Asked for after Phase 7 |
| Closing panel layout | Heading left, email, copy button and button right | Centred heading, one line of text and one button, rings behind | Phase 7 brief |
| Closing panel light | One blurred conic blob | Four drifting soft lights and a spotlight that follows the mouse | Phase 7 brief asks for subtle lighting and hover effects |
| Footer shape | Square top | Rounded top, same corners as the panels | To connect it to the rest of the site |
| Footer columns | Pages, Elsewhere | Pages, Services, Contact and Social | Phase 7 brief |
| Footer name | Mixed case, photo strip | Capitals, strip of this site's own project art, two lines on phones | Own artwork; one line is too small on a phone |
