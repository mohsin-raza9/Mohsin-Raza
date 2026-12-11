"use client";

/**
 * "Let's build websites that work." set very large.
 *
 * Three lines slide in from opposite sides, lock into one centred sentence while
 * the section is in the middle of the screen, then part again. Behind them an
 * outlined line keeps travelling at its own, faster pace.
 */
import { useRef } from "react";
import { m, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useMedia } from "@/lib/use-media";
import { useReveal } from "@/lib/use-reveal";
import styles from "./big-type.module.css";

/** Sideways travel in vw: it nearly stops between 0.33 and 0.6 so the words can be read. */
function useSlide(progress: MotionValue<number>, travel: number, live: boolean) {
  const place = useTransform(progress, [0.07, 0.33, 0.6, 0.94], [1, 0.015, -0.015, -1]);
  return useTransform(place, (at) => (live ? `${(at * travel).toFixed(2)}vw` : "0vw"));
}

function Line({ x, delay, children }: { x: MotionValue<string>; delay: number; children: React.ReactNode }) {
  const mask = useReveal<HTMLDivElement>(0.35);

  return (
    <m.div className={styles.line} style={{ x }}>
      <div ref={mask} className={styles.mask}>
        <div data-reveal="" className={styles.words} style={{ "--delay": `${delay}s` } as React.CSSProperties}>
          {children}
        </div>
      </div>
    </m.div>
  );
}

export function BigType() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  /* false on the server, so without JavaScript the sentence stays centred */
  const ready = useMedia("(min-width: 1px)");
  const live = ready && !reduced;

  const near = useInView(ref, { once: true, margin: "800px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 36, mass: 0.3 });

  const first = useSlide(progress, 34, live);
  const second = useSlide(progress, -27, live);
  const third = useSlide(progress, 42, live);
  /* the outlined line behind never pauses */
  const behind = useTransform(progress, (at) => (live ? `${((at - 0.5) * 130).toFixed(2)}vw` : "0vw"));
  /* the teal echo slides out from under "websites" and back again */
  const echo = useSlide(progress, 9, live);
  const spin = useTransform(progress, [0, 1], [-90, 270]);

  return (
    <section ref={ref} id="statement" aria-labelledby="statement-title" className={styles.section} data-near={near || undefined}>
      <h2 id="statement-title" className="sr-only">
        Let&apos;s build websites that work.
      </h2>

      <div aria-hidden className={styles.stage}>
        <m.p className={styles.behind} style={{ x: behind }}>
          websites &nbsp;web apps &nbsp;AI tools &nbsp;dashboards
        </m.p>

        <Line x={first} delay={0}>
          <span className={styles.picture}>Let&rsquo;s build</span>
        </Line>

        <Line x={second} delay={0.06}>
          <span className={styles.layered}>
            <m.span className={styles.echo} style={{ x: echo }}>
              websites
            </m.span>
            <span className={styles.solid}>websites</span>
          </span>
        </Line>

        <Line x={third} delay={0.12}>
          <span className={styles.hollow}>that</span>
          <span className={styles.pictureEnd}>work</span>
          <span className={styles.stop} />
          <m.svg viewBox="0 0 24 24" className={styles.star} style={{ rotate: live ? spin : 0 }}>
            <path d="M12 0c1 6.4 5.6 11 12 12-6.4 1-11 5.6-12 12-1-6.4-5.6-11-12-12C6.4 11 11 6.4 12 0Z" />
          </m.svg>
        </Line>
      </div>

      <div className="wrap relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[0.9375rem] text-mute">
        <p>Websites, web apps and AI tools, built by Mohsin Raza.</p>
        <p>Your project could be next.</p>
      </div>
    </section>
  );
}
