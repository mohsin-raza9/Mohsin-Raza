"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { FloatingTags, type Tag } from "@/components/hero/FloatingTags";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloatTag } from "@/components/ui/FloatTag";
import { heroCopy, heroTags } from "@/data/contact";
import { site } from "@/data/site";
import { ContactCards } from "./ContactCards";

const MOUSE_SPRING = { stiffness: 120, damping: 18 };

/** Where each bubble floats on wide screens, as on the reference: two on each side, at different heights. */
const places = [
  { place: "top-[14%] left-[3%] desk:left-[4%]", delay: 0.7, depth: 30 },
  { place: "top-[0%] right-[2%] desk:right-[3%]", delay: 0.8, depth: 20, tail: "62%" },
  { place: "top-[68%] left-[6%] desk:left-[8%]", delay: 0.9, depth: 42 },
  { place: "top-[56%] right-[5%] desk:right-[7%]", delay: 1, depth: 36, tail: "62%" },
] as const;

const floating: Tag[] = heroTags.map((tag, index) => ({
  label: tag.text,
  color: tag.color,
  ...places[index],
}));

/** Opening of the contact page: promise, floating service labels, and the three ways to reach me. */
export function ContactHero() {
  const still = useReducedMotion();

  // Mouse position across the screen, from -0.5 to 0.5, as on the home page.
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
      aria-label="Contact"
      className="relative isolate overflow-clip pb-14 tablet:pb-20"
      onPointerMove={follow}
      onPointerLeave={rest}
    >
      <HeroBackground />

      <div className="wrap pt-12 tablet:pt-16">
        <div className="relative flex flex-col items-center text-center">
          <FloatingTags x={x} y={y} items={floating} label={null} className="max-tablet:hidden" />

          <Rise>
            <Eyebrow>{site.availability}</Eyebrow>
          </Rise>

          <SplitText
            as="h1"
            text={heroCopy.heading}
            faint={heroCopy.faint}
            className="mt-6 max-w-[11.5em] text-hero font-semibold max-[24rem]:text-[11vw]"
          />

          <Rise delay={0.3}>
            <p className="mt-6 max-w-[46ch] text-lead text-balance text-mute">{heroCopy.text}</p>
          </Rise>

          {/* on phones the labels sit in a row instead of floating around the text */}
          <ul aria-hidden className="mt-8 flex flex-wrap justify-center gap-x-3 gap-y-4 tablet:hidden">
            {heroTags.map((tag, index) => (
              <li key={tag.text}>
                <FloatTag color={tag.color} delay={0.7 + index * 0.1}>
                  {tag.text}
                </FloatTag>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 tablet:mt-24">
          <ContactCards />
        </div>
      </div>
    </section>
  );
}
