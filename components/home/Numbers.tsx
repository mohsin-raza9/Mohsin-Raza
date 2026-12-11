"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Artwork, type ArtName } from "@/components/art";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { numbers } from "@/data/numbers";
import { cn } from "@/lib/cn";
import { useMedia } from "@/lib/use-media";
import { CountUp } from "./CountUp";
import styles from "./numbers.module.css";

/** Where each tile flies in from, in px and degrees. */
const flights = [
  { x: -260, y: 180, rotate: -14 },
  { x: 240, y: -30, rotate: 14 },
  { x: 320, y: 120, rotate: -10 },
  { x: 260, y: 260, rotate: 9 },
  { x: -300, y: 220, rotate: 12 },
  { x: -120, y: 300, rotate: -18 },
  { x: 180, y: 340, rotate: -7 },
];

interface TileProps {
  /** Grid area, and the tile's colours. */
  area: "a" | "b" | "c" | "d" | "e" | "f" | "g";
  order: number;
  /** 0 while the tiles are scattered, 1 once they have settled. */
  assembly: MotionValue<number>;
  assemble: boolean;
  children: React.ReactNode;
}

function Tile({ area, order, assembly, assemble, children }: TileProps) {
  const landed = useTransform(assembly, [order * 0.03, 0.8 + order * 0.03], [0, 1]);
  const transform = useTransform(landed, (t) => {
    if (!assemble) return "none";
    const { x, y, rotate } = flights[order];
    const left = 1 - t;
    return `translate(${(x * left).toFixed(1)}px, ${(y * left).toFixed(1)}px) rotate(${(rotate * left).toFixed(2)}deg) scale(${(0.88 + 0.12 * t).toFixed(4)})`;
  });

  return (
    <motion.div className={styles[area]} style={{ transform }}>
      <Reveal className="h-full">
        <article className={styles.tile} data-art-hover>
          {children}
        </article>
      </Reveal>
    </motion.div>
  );
}

/** A small tilted copy of a project illustration, floating inside a tile. */
function Mockup({ art, className }: { art: ArtName; className: string }) {
  return (
    <div aria-hidden className={cn(styles.mockup, className)}>
      <Artwork name={art} />
    </div>
  );
}

function list(names: string[]) {
  return new Intl.ListFormat("en-GB", { type: "conjunction" }).format(names);
}

export function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMedia("(min-width: 56.3125rem)");
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.2"] });
  const assembly = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const fly = { assembly, assemble: wide && !reduced };
  const building = numbers.nextApps.every((app) => app.status === "In progress");

  return (
    <section id="numbers" aria-label="Real work, real numbers" className="overflow-x-clip bg-white py-section">
      <div className="wrap">
        <header className="mb-12 flex flex-col items-center text-center">
          <Eyebrow>By the numbers</Eyebrow>
          <SplitText text="Real work," faint="real numbers." className="mt-5 text-h2 font-semibold" />
          <p className="mt-4 max-w-[32rem] text-lead text-mute">Every figure here is counted from the projects on this site.</p>
        </header>

        <div ref={ref} className={styles.bento}>
          <Tile area="a" order={0} {...fly}>
            <p className={styles.label}>In this portfolio</p>
            <Mockup art="game" className={styles.heroShot} />
            <Mockup art="spam" className={styles.heroShotSmall} />
            <div className="relative mt-auto">
              <p className={styles.huge}>
                <CountUp value={numbers.total} />
              </p>
              <p className={cn(styles.caption, "max-w-[17rem]")}>Projects: web apps, machine learning tools and desktop software.</p>
            </div>
          </Tile>

          <Tile area="b" order={1} {...fly}>
            <p className={styles.label}>Python</p>
            <p className={styles.big}>
              <CountUp value={numbers.python} />
            </p>
            <p className={cn(styles.caption, styles.foot)}>projects written in it</p>
          </Tile>

          <Tile area="c" order={2} {...fly}>
            <p className={styles.label}>Kinds of work</p>
            <p className={styles.big}>
              <CountUp value={numbers.kinds.length} />
            </p>
            <ul className={cn(styles.foot, "flex flex-wrap content-start gap-1.5")}>
              {numbers.kinds.map((kind) => (
                <li key={kind} className="rounded-full bg-ink px-2.5 py-1.5 text-xs font-semibold text-white">
                  {kind}
                </li>
              ))}
            </ul>
          </Tile>

          <Tile area="d" order={3} {...fly}>
            <Mockup art="subtitles" className={styles.wideShot} />
            <Mockup art="house" className={styles.wideShotSmall} />
            <p className="relative mt-auto self-start rounded-full bg-ink px-4 py-2 text-[0.8125rem] font-medium text-white">
              MugiSub and House Price Predictor
            </p>
          </Tile>

          <Tile area="e" order={4} {...fly}>
            <p className={styles.label}>Machine learning</p>
            <p className={styles.big}>
              <CountUp value={numbers.models} />
            </p>
            <p className={cn(styles.caption, styles.foot)}>scikit-learn models, each with a Streamlit app</p>
          </Tile>

          <Tile area="f" order={5} {...fly}>
            <p className={styles.label}>Next.js</p>
            <p className={styles.big}>
              <CountUp value={numbers.nextApps.length} />
            </p>
            <p className={cn(styles.caption, styles.foot)}>
              web apps{building && " in progress"}: {list(numbers.nextApps.map((app) => app.name))}
            </p>
          </Tile>

          <Tile area="g" order={6} {...fly}>
            <p className={styles.label}>Data</p>
            <p className={styles.big}>
              <span aria-hidden>2 → 1</span>
              <span className="sr-only">Two formats into one</span>
            </p>
            <p className={cn(styles.caption, styles.foot)}>Two device data formats turned into one clean shape, checked with unit tests.</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
