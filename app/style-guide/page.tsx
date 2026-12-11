import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { LogoMark } from "@/components/brand/LogoMark";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Review page for the design foundation. Not linked from the nav and hidden from search. */
export const metadata: Metadata = { title: "Style guide", robots: { index: false, follow: false } };

const colors = [
  ["white", "bg-white"],
  ["panel", "bg-panel"],
  ["panel-2", "bg-panel-2"],
  ["line", "bg-line"],
  ["line-2", "bg-line-2"],
  ["faint", "bg-faint"],
  ["mute", "bg-mute"],
  ["soft", "bg-soft"],
  ["ink", "bg-ink"],
  ["blue", "bg-blue"],
  ["green", "bg-green"],
  ["orange", "bg-orange"],
  ["yellow", "bg-yellow"],
  ["pink", "bg-pink"],
  ["purple", "bg-purple"],
  ["lavender", "bg-lavender"],
  ["sky", "bg-sky"],
  ["cream", "bg-cream"],
  ["blush", "bg-blush"],
];

const type = [
  ["Hero", "text-hero font-semibold", "Websites and AI"],
  ["Section heading", "text-h2 font-semibold", "Selected work"],
  ["Card title", "text-h3 font-semibold", "Spam detection app"],
  ["Lead", "text-lead text-mute", "Short supporting text under a heading."],
  ["Body", "text-body", "Body copy sits at 16.5 px with open line spacing."],
  ["Label", "text-label font-medium", "Label and small print"],
];

const radii = [
  ["chip 8", "rounded-chip"],
  ["button 12", "rounded-button"],
  ["image 15", "rounded-image"],
  ["card 22", "rounded-card"],
  ["panel 28", "rounded-panel"],
];

const shadows = [
  ["button", "shadow-button"],
  ["tag", "shadow-tag"],
  ["lift", "shadow-lift"],
  ["fan", "shadow-fan"],
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-12">
      <Reveal>
        <h2 className="mb-6 text-h3">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}

export default function StyleGuidePage() {
  return (
    <div className="wrap pb-section">
      <div className="flex flex-col items-start gap-4 py-14">
        <Eyebrow>Design foundation</Eyebrow>
        <SplitText as="h1" text="One system," faint="used everywhere." className="text-h2" />
      </div>

      <Block title="Logo">
        <div className="grid gap-4 tablet:grid-cols-2">
          <div className="grid min-h-40 place-items-center rounded-card border border-line">
            <Logo className="scale-150" />
          </div>
          <div className="grid min-h-40 place-items-center rounded-card bg-ink">
            <Logo background="dark" className="scale-150" />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-end gap-6">
          <LogoMark className="size-24" />
          <LogoMark className="size-12" />
          <LogoMark className="size-8" />
          <LogoMark className="size-4" />
        </div>
      </Block>

      <Block title="Colour">
        <ul className="grid grid-cols-3 gap-3 tablet:grid-cols-5 desk:grid-cols-7">
          {colors.map(([name, swatch]) => (
            <li key={name}>
              <div className={`h-20 rounded-image border border-line ${swatch}`} />
              <p className="mt-1.5 text-label">{name}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Type: Geist">
        <dl className="space-y-5">
          {type.map(([name, style, sample]) => (
            <div key={name}>
              <dt className="text-label text-mute">{name}</dt>
              <dd className={style}>{sample}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/contact" arrow>
            Start a Project
          </Button>
          <Button href="/work" variant="line">
            Explore My Work
          </Button>
          <Button href="/contact" size="sm" arrow>
            Let&apos;s Talk
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-card bg-ink p-5">
          <Button href="/contact" variant="light" arrow>
            On dark
          </Button>
          <Button href="/work" variant="ghost">
            On dark, second
          </Button>
        </div>
      </Block>

      <Block title="Radius and shadow">
        <div className="flex flex-wrap gap-4">
          {radii.map(([name, radius]) => (
            <div key={name} className={`grid size-28 place-items-center border border-line-2 bg-panel text-label ${radius}`}>
              {name}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-8 pb-6">
          {shadows.map(([name, shadow]) => (
            <div key={name} className={`grid h-24 w-36 place-items-center rounded-card bg-white text-label ${shadow}`}>
              {name}
            </div>
          ))}
        </div>
      </Block>

      <Block title="Layout">
        <p className="max-w-[60ch] text-mute">
          Content is at most 1240 px wide with 20 px side padding. Sections use 72 to 120 px of vertical space. Layout
          changes at 560, 760, 940 and 1000 px; the menu button replaces the dark pill at 940 px and below.
        </p>
      </Block>
    </div>
  );
}
