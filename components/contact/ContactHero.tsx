"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { FloatingTags, type Tag } from "@/components/hero/FloatingTags";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloatTag } from "@/components/ui/FloatTag";
import { heroTags } from "@/data/contact";
import { site } from "@/data/site";
import { ContactCards } from "./ContactCards";

const MOUSE_SPRING = { stiffness: 120, damping: 18 };

/** Where each service label floats on wide screens: beside the eyebrow and beside the paragraph. */
const places = [
  { place: "top-[3%] left-[4%] desk:left-[7%]", delay: 0.7, depth: 30 },
  { place: "top-[9%] right-[3%] desk:right-[8%]", delay: 0.8, depth: 20, tail: "62%" },
  { place: "bottom-[2%] left-[1%] desk:left-[5%]", delay: 0.9, depth: 42 },
  { place: "bottom-[16%] right-[0%] desk:right-[6%]", delay: 1, depth: 36, tail: "62%" },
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
            text="Have a project in mind?"
            faint="Let’s build it together."
            className="mt-6 max-w-[11.5em] text-hero font-semibold max-[24rem]:text-[11vw]"
          />

          <Rise delay={0.3}>
            <p className="mt-6 max-w-[44ch] text-lead text-balance text-mute">
              Tell me about your idea, your goals and what you want to create. I’ll review your requirements and get
              back to you.
            </p>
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
