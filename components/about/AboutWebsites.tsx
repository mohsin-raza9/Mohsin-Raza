"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutWebsites } from "@/data/about";
import styles from "./about-websites.module.css";

/**
 * Project and site names that scroll from right to left in a loop. It stops while
 * the pointer is over it or a link has keyboard focus, and a click on it stops it
 * for good: the link still opens, and the list stays still until the Play button
 * (or a click between the names) starts it again. Every name is a link to the project.
 */
export function AboutWebsites() {
  const [paused, setPaused] = useState(false);

  /* a click on a name stops the list and opens the link; a click on the gap toggles it */
  const onBandClick = (event: MouseEvent) => {
    const onLink = (event.target as HTMLElement).closest("a") !== null;
    setPaused((value) => (onLink ? true : !value));
  };

  const list = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Projects and websites"}>
      {aboutWebsites.items.map((item) => {
        const external = item.href.startsWith("http");
        return (
          <li key={item.name}>
            <Link
              href={item.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              tabIndex={hidden ? -1 : undefined}
            >
              {item.name}
              {!hidden && external && <span className="sr-only"> (opens in a new tab)</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section aria-label="Websites I've built" className={styles.section}>
      <div className="wrap">
        <div className={styles.head}>
          <SplitText text={aboutWebsites.heading} faint={aboutWebsites.faint} className={`${styles.title} text-h2 font-semibold`} />
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play the scrolling list" : "Pause the scrolling list"}
          >
            {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          </button>
        </div>
      </div>

      {/* full width, edge to edge; the second list is a copy that makes the loop seamless */}
      <Reveal>
        <div className={styles.mq} data-paused={paused || undefined} onClick={onBandClick}>
          <div className={styles.track}>
            {list()}
            {list(true)}
          </div>
        </div>
      </Reveal>

      <div className="wrap">
        <p className={styles.next}>
          {aboutWebsites.next.text}{" "}
          <Link href={aboutWebsites.next.link.href} className={styles.cta}>
            {aboutWebsites.next.link.label}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}
