"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/data/site";
import { useReveal } from "@/lib/use-reveal";
import styles from "./final-cta.module.css";

/** Ring diameters in rem, inside out. */
const rings = [27, 43, 60, 78];

interface FinalCtaProps {
  /** The pill above the heading. */
  tag?: string;
  heading?: string;
  description?: string;
  button?: { label: string; href: string; onClick?: React.MouseEventHandler<HTMLAnchorElement> };
}

/** The last word of a page: one dark panel, one button. Without props it is the home page's. */
export function FinalCta({
  tag = "Open for client work",
  heading = "Let’s build something that brings you leads.",
  description = "Have an idea or a project in mind? Let’s turn it into something meaningful.",
  button = { label: "Start a Project", href: site.bookingUrl || "/contact" },
}: FinalCtaProps = {}) {
  const ringsRef = useReveal<HTMLDivElement>(0);

  /* the soft spotlight follows a mouse; touch screens simply do not get it */
  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  return (
    <section id="start" aria-label="Start a project" className={styles.section}>
      <div className="wrap">
        <div className={styles.panel} onPointerMove={follow}>
          <div aria-hidden className={styles.light} />
          <div aria-hidden className={styles.spot} />

          <div ref={ringsRef} aria-hidden className={styles.rings}>
            {rings.map((size, index) => (
              <span
                key={size}
                data-reveal=""
                className={styles.ring}
                style={{ width: `${size}rem`, height: `${size}rem`, "--delay": `${index * 0.08}s` } as React.CSSProperties}
              />
            ))}
            <span className={styles.orbit} style={{ width: `${rings[0]}rem`, height: `${rings[0]}rem` }} />
            <span className={styles.orbitSlow} style={{ width: `${rings[1]}rem`, height: `${rings[1]}rem` }} />
          </div>

          <Reveal index={0}>
            <Eyebrow className={styles.tag}>{tag}</Eyebrow>
          </Reveal>
          <SplitText
            text={heading}
            className="mx-auto mt-6 max-w-[10.5em] text-[clamp(2.5rem,min(7vw,13vh),5.75rem)] leading-[0.98] font-semibold tracking-[-0.05em]"
          />
          <Reveal index={1} className="flex flex-col items-center">
            <p className="mt-7 max-w-[31rem] text-lead text-white/70">
              {description}
            </p>
            <span className={styles.action}>
              <Button href={button.href} onClick={button.onClick} variant="light" arrow className={styles.button}>
                {button.label}
              </Button>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
