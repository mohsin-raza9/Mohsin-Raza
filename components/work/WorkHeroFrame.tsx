"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import styles from "./work-hero.module.css";

const MOUSE_SPRING = { stiffness: 120, damping: 18 };

/** Angle each card starts from before it swings into the stack. */
const ENTRY_ANGLES = [-28, 20, -16, 18, -22, 14, 26];
/** The stack fans out: the first card leans left, the last leans right. */
const FAN_START = -10;
const FAN_STEP = 3.8;

interface StackCardProps {
  index: number;
  count: number;
  scroll: MotionValue<number>;
  still: boolean;
  children: React.ReactNode;
  className?: string;
}

/** One card of the stack: springs out of the middle, then bobs slowly. */
function StackCard({ index, count, scroll, still, children, className }: StackCardProps) {
  /** Distance from the middle card, for example -3 to 3. */
  const h = index - (count - 1) / 2;
  const enter = useMotionValue(0);

  useEffect(() => {
    if (still) {
      enter.set(1);
      return;
    }
    const controls = animate(enter, 1, { type: "spring", stiffness: 150, damping: 18, delay: 0.3 + index * 0.075 });
    return () => controls.stop();
  }, [enter, index, still]);

  const transform = useTransform(() => {
    const t = enter.get();
    const spread = 1 + 0.12 * (still ? 0 : scroll.get());
    const x = `calc(var(--sx) * ${(h * t * spread).toFixed(4)})`;
    const y = `calc(var(--sy) * ${(h * t * spread).toFixed(4)} + ${((1 - t) * 56).toFixed(2)}px)`;
    const angle = ENTRY_ANGLES[index % ENTRY_ANGLES.length] * (1 - t) + (FAN_START + index * FAN_STEP) * t;
    return `translate3d(${x}, ${y}, 0) rotate(${angle.toFixed(2)}deg) scale(${(0.7 + 0.3 * t).toFixed(4)})`;
  });
  const opacity = useTransform(enter, [0, 0.35], [0, 1]);

  return (
    <m.div className={`${styles.slot} ${className ?? ""}`} style={{ transform, opacity, zIndex: index + 1 }}>
      <div className={styles.float} style={{ "--delay": `${index * -0.9}s` } as React.CSSProperties}>
        <div className={styles.face} data-art-hover>
          {children}
        </div>
      </div>
    </m.div>
  );
}

/** One card of the stack as the server sends it: the drawing is already made. */
export interface StackProject {
  slug: string;
  name: string;
  /** Colour of the mat around the drawing. */
  frame: string;
  art: React.ReactNode;
}

interface StackProps {
  projects: StackProject[];
  /** How many projects there are in all, shown on the black card. */
  total: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  scroll: MotionValue<number>;
  still: boolean;
}

/** Project cards, then the black card that says how many there are. */
function Stack({ projects, total, x, y, scroll, still }: StackProps) {
  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(y, [-0.5, 0.5], [2.5, -2.5]);
  // the whole stack drifts up a little more slowly than the page as it scrolls away
  const drift = useTransform(scroll, [0, 1], [0, -44]);
  const count = projects.length + 1;

  return (
    <m.div
      className="absolute inset-0"
      style={{ rotateX, rotateY, y: still ? 0 : drift, transformPerspective: 1200 }}
      role="img"
      aria-label={`${total} projects, including ${projects.map((project) => project.name).join(", ")}`}
    >
      {projects.map((project, index) => (
        <StackCard key={project.slug} index={index} count={count} scroll={scroll} still={still}>
          <div className={styles.border} style={{ background: project.frame }}>
            <div className={styles.art}>{project.art}</div>
          </div>
        </StackCard>
      ))}
      <StackCard index={projects.length} count={count} scroll={scroll} still={still} className={styles.countSlot}>
        <div className={styles.count}>
          <span className={styles.countNumber}>{total}</span>
          <span className={styles.countLabel}>projects</span>
        </div>
      </StackCard>
    </m.div>
  );
}

interface WorkHeroFrameProps {
  /** The text parts, drawn on the server and placed around the stack (see WorkHero). */
  label: React.ReactNode;
  copy: React.ReactNode;
  stats: React.ReactNode;
  stack: StackProject[];
  total: number;
}

/**
 * The moving part of the Work hero: the section that follows the pointer and the scroll, and the
 * stack of cards that swings out of the middle. Everything else in the hero is passed in as ready
 * made HTML, so only this much code is sent to the browser.
 */
export function WorkHeroFrame({ label, copy, stats, stack, total }: WorkHeroFrameProps) {
  const still = useReducedMotion() ?? false;
  const section = useRef<HTMLElement>(null);

  // Mouse position across the screen, from -0.5 to 0.5, as on the home and About heroes.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, MOUSE_SPRING);
  const y = useSpring(mouseY, MOUSE_SPRING);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const scroll = useSpring(scrollYProgress, { stiffness: 190, damping: 34, mass: 0.35 });

  const follow = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || still) return;
    mouseX.set(event.clientX / window.innerWidth - 0.5);
    mouseY.set(event.clientY / window.innerHeight - 0.5);
  };
  const rest = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section ref={section} aria-label="All projects" className={styles.hero} onPointerMove={follow} onPointerLeave={rest}>
      <div aria-hidden className={styles.wash} />
      <div aria-hidden className={styles.peach} />
      <div aria-hidden className={styles.lines} />

      <div className={`wrap ${styles.grid}`}>
        {label}
        {copy}

        <div className={styles.stage}>
          <Stack projects={stack} total={total} x={x} y={y} scroll={scroll} still={still} />
        </div>

        {stats}
      </div>
    </section>
  );
}
