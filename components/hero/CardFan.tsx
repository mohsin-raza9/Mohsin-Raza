"use client";

import { useEffect, type RefObject } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Artwork, artwork } from "@/components/art";
import { heroCards, type HeroCard } from "./cards";
import styles from "./hero.module.css";

/** Angle each card starts from before it swings into its place in the fan. */
const ENTRY_ANGLES = [-30, 22, -18, 16, -14, 20, -24, 32];

interface FanCardProps {
  card: HeroCard;
  index: number;
  count: number;
  scroll: MotionValue<number>;
  still: boolean;
}

function FanCard({ card, index, count, scroll, still }: FanCardProps) {
  /** Distance from the middle of the fan, for example -3.5 to 3.5. */
  const h = index - (count - 1) / 2;
  const enter = useMotionValue(0);

  useEffect(() => {
    if (still) {
      enter.set(1);
      return;
    }
    const controls = animate(enter, 1, { type: "spring", stiffness: 120, damping: 14, delay: 0.45 + index * 0.07 });
    return () => controls.stop();
  }, [enter, index, still]);

  const transform = useTransform(() => {
    const t = enter.get();
    const p = still ? 0 : scroll.get();
    const x = `calc(var(--step) * ${(h * t).toFixed(4)} * (1 + var(--gain) * ${p.toFixed(4)}))`;
    const y = `calc(var(--drop) * ${(h * h * t).toFixed(4)} + ${((1 - t) * 60).toFixed(2)}px - var(--lift) * ${p.toFixed(4)})`;
    const angle = ENTRY_ANGLES[index % ENTRY_ANGLES.length] * (1 - t) + h * 5 * t;
    return `translate3d(${x}, ${y}, 0) rotate(${angle.toFixed(2)}deg) scale(${(0.7 + 0.3 * t).toFixed(4)})`;
  });
  const opacity = useTransform(enter, [0, 0.4], [0, 1]);
  const { art, title, kind } = card;

  return (
    <motion.div
      className={`fan-card ${styles.slot}`}
      style={
        {
          transform,
          opacity,
          zIndex: 4 - Math.floor(Math.abs(h)),
          "--h": h,
          "--h2": h * h,
        } as React.ComponentProps<typeof motion.div>["style"]
      }
    >
      <div className={styles.float} style={{ "--delay": `${-index * 0.9}s` } as React.CSSProperties}>
        <div className={styles.face} style={{ background: artwork[art].frame }} data-art-hover>
          <div className={styles.art}>
            <Artwork name={art} />
          </div>
          <p className={styles.caption}>
            <span className="block text-[0.75rem] font-semibold">{title}</span>
            <span className="block text-[0.6875rem] text-on-dark-mute">{kind}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

interface CardFanProps {
  /** The whole hero; the fan opens as it scrolls away. */
  sectionRef: RefObject<HTMLElement | null>;
  tiltX: MotionValue<number>;
  tiltY: MotionValue<number>;
}

export function CardFan({ sectionRef, tiltX, tiltY }: CardFanProps) {
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const scroll = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      className="absolute inset-0"
      style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1200 }}
      role="img"
      aria-label={`Website and app designs: ${heroCards.map((c) => `${c.title}, ${c.kind}`).join("; ")}`}
    >
      {heroCards.map((card, index) => (
        <FanCard key={card.title} card={card} index={index} count={heroCards.length} scroll={scroll} still={still} />
      ))}
    </motion.div>
  );
}
