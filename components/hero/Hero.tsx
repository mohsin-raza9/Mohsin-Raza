"use client";

import { useRef } from "react";
import { useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/data/site";
import { CardFan } from "./CardFan";
import { FloatingTags } from "./FloatingTags";
import { HeroBackground } from "./HeroBackground";
import { Headline } from "./Headline";
import styles from "./hero.module.css";

const MOUSE_SPRING = { stiffness: 120, damping: 18 };

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const still = useReducedMotion();

  // Mouse position across the screen, from -0.5 to 0.5.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, MOUSE_SPRING);
  const y = useSpring(mouseY, MOUSE_SPRING);
  const tiltY = useTransform(x, [-0.5, 0.5], [-8, 8]);
  const tiltX = useTransform(y, [-0.5, 0.5], [6, -6]);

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
      ref={section}
      aria-labelledby="hero-title"
      className="relative isolate overflow-clip"
      onPointerMove={follow}
      onPointerLeave={rest}
    >
      <HeroBackground />

      <div className="wrap flex flex-col items-center pt-12 text-center tablet:pt-16">
        <div className={styles.rise}>
          <Eyebrow>{site.availability}</Eyebrow>
        </div>

        <Headline id="hero-title" />

        <p className={`${styles.rise} mt-6 max-w-[44ch] text-lead text-balance text-mute`} style={delay(0.45)}>
          {site.description}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <div className={styles.rise} style={delay(0.6)}>
            <Button href="/contact" arrow>
              Start a Project
            </Button>
          </div>
          <div className={styles.rise} style={delay(0.74)}>
            <Button href="/work" variant="line">
              Explore My Work
            </Button>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className={`${styles.fan} relative`}>
          <CardFan sectionRef={section} tiltX={tiltX} tiltY={tiltY} />
          <FloatingTags x={x} y={y} />
        </div>
      </div>

      <noscript>
        <style>
          {".fan-card{opacity:1!important;transform:translate(calc(var(--step) * var(--h)),calc(var(--drop) * var(--h2))) rotate(calc(var(--h) * 5deg))!important}"}
        </style>
      </noscript>
    </section>
  );
}
