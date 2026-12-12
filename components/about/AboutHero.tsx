"use client";

import { useEffect } from "react";
import {
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Artwork, artwork, type ArtName } from "@/components/art";
import { FloatingTags, type Tag } from "@/components/hero/FloatingTags";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloatTag } from "@/components/ui/FloatTag";
import { aboutCards, aboutHero, aboutTags } from "@/data/about";
import styles from "./about-hero.module.css";
import { ProfileCard } from "./ProfileCard";

const MOUSE_SPRING = { stiffness: 120, damping: 18 };
const TILT_DEGREES = 11;

/** Where each label floats on wide screens: two on each side of the cards, at different heights. */
const places = [
  { place: "top-[3%] left-[1%]", delay: 0.7, depth: 30 },
  { place: "top-[11%] right-[0%]", delay: 0.8, depth: 20, tail: "62%" },
  { place: "bottom-[6%] left-[10%]", delay: 0.9, depth: 42 },
  { place: "right-[4%] bottom-[20%]", delay: 1, depth: 36, tail: "62%" },
] as const;

const floating: Tag[] = aboutTags.map((tag, index) => ({
  label: tag.text,
  color: tag.color,
  ...places[index],
}));

/** One tilted project card. `side` is -1 for the left card and 1 for the right. */
function TiltedCard({ art, side, still }: { art: ArtName; side: -1 | 1; still: boolean }) {
  const enter = useMotionValue(0);

  useEffect(() => {
    if (still) {
      enter.set(1);
      return;
    }
    // swings out from behind the profile card on a spring, as the home page cards do
    const controls = animate(enter, 1, { type: "spring", stiffness: 170, damping: 19, delay: 0.35 });
    return () => controls.stop();
  }, [enter, still]);

  const transform = useTransform(() => {
    const t = enter.get();
    const x = `calc(var(--dx) * ${(side * t).toFixed(4)})`;
    const y = `calc(var(--dy) * ${t.toFixed(4)} + ${((1 - t) * 50).toFixed(2)}px)`;
    return `translate3d(${x}, ${y}, 0) rotate(${(side * TILT_DEGREES * t).toFixed(2)}deg) scale(${(0.75 + 0.25 * t).toFixed(4)})`;
  });
  const opacity = useTransform(enter, [0, 0.4], [0, 1]);

  return (
    <m.div aria-hidden className={styles.slot} style={{ transform, opacity }}>
      <div className={styles.float} style={{ "--delay": `${side * -1.5}s` } as React.CSSProperties}>
        <div className={styles.face} data-art-hover>
          <div className={styles.border} style={{ background: artwork[art].frame }}>
            <div className={styles.art}>
              <Artwork name={art} />
            </div>
          </div>
        </div>
      </div>
    </m.div>
  );
}

/**
 * The two tilted cards follow the mouse. The profile card is kept out of that
 * tilt on purpose: a flat card keeps its text sharp at every pixel density.
 */
function Group({ x, y, still }: { x: MotionValue<number>; y: MotionValue<number>; still: boolean }) {
  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(y, [-0.5, 0.5], [2.5, -2.5]);

  return (
    <>
      <m.div className="absolute inset-0" style={{ rotateX, rotateY, transformPerspective: 1200 }}>
        <TiltedCard art={aboutCards.left} side={-1} still={still} />
        <TiltedCard art={aboutCards.right} side={1} still={still} />
      </m.div>
      <Rise delay={0.25} className={styles.centre}>
        <ProfileCard />
      </Rise>
    </>
  );
}

/** Opening of the About page: who I am, what I build, and the card group. */
export function AboutHero() {
  const still = useReducedMotion() ?? false;

  // Mouse position across the screen, from -0.5 to 0.5, as on the home and Contact heroes.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, MOUSE_SPRING);
  const y = useSpring(mouseY, MOUSE_SPRING);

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
    <section
      aria-label="About"
      className="relative isolate overflow-clip pb-16 tablet:pb-24"
      onPointerMove={follow}
      onPointerLeave={rest}
    >
      <HeroBackground />

      <div className="wrap flex flex-col items-center pt-12 text-center tablet:pt-16">
        <Rise>
          <Eyebrow>{aboutHero.label}</Eyebrow>
        </Rise>

        <SplitText
          as="h1"
          text={aboutHero.heading}
          faint={aboutHero.faint}
          className="mt-6 max-w-[10.6em] text-hero font-semibold max-[24rem]:text-[11vw]"
        />

        <Rise delay={0.3}>
          <p className="mt-6 max-w-[46ch] text-lead text-balance text-mute">{aboutHero.text}</p>
        </Rise>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Rise delay={0.38}>
            <Button href={aboutHero.primary.href} arrow>
              {aboutHero.primary.label}
            </Button>
          </Rise>
          <Rise delay={0.46}>
            <Button href={aboutHero.secondary.href} variant="line">
              {aboutHero.secondary.label}
            </Button>
          </Rise>
        </div>

        <div className="relative mt-9 w-full max-w-[47.5rem] tablet:mt-10">
          <div className={styles.stage}>
            <Group x={x} y={y} still={still} />
            <FloatingTags x={x} y={y} items={floating} label={null} className="max-tablet:hidden" />
          </div>

          {/* on phones the labels sit in a row under the cards instead of floating around them */}
          <ul aria-hidden className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-4 tablet:hidden">
            {aboutTags.map((tag, index) => (
              <li key={tag.text}>
                <FloatTag color={tag.color} delay={0.9 + index * 0.1}>
                  {tag.text}
                </FloatTag>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
