"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Artwork } from "@/components/art";
import { cn } from "@/lib/cn";
import type { ShowcaseCard } from "@/data/showcase";
import styles from "./work.module.css";

/** Where a card starts, in percent of its own size, before the stack lays out. */
export interface Start {
  x: number;
  y: number;
  rotate: number;
  layer: number;
}

const dot = { Live: "bg-green", Completed: "bg-green", "In progress": "bg-yellow", Sample: "bg-faint" } as const;

interface WorkCardProps {
  card: ShowcaseCard;
  shape: "tall" | "wide";
  /** Position in reading order, 0 to 5. */
  order: number;
  start: Start;
  /** 0 while the cards are stacked, 1 once they have landed. */
  assembly: MotionValue<number>;
  assemble: boolean;
}

export function WorkCard({ card, shape, order, start, assembly, assemble }: WorkCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  /* picture parallax: -1 to 1 while the card crosses the screen */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });
  const drift = useTransform(smooth, [0, 1], [-1, 1]);

  /* each card lands a moment after the one before it */
  const landed = useTransform(assembly, [order * 0.035, 0.82 + order * 0.035], [0, 1]);
  const transform = useTransform(landed, (t) => {
    if (!assemble) return "none";
    const left = 1 - t;
    return `translate(${(start.x * left).toFixed(2)}%, ${(start.y * left).toFixed(2)}%) rotate(${(start.rotate * left).toFixed(2)}deg) scale(${(0.74 + 0.26 * t).toFixed(4)})`;
  });
  const opacity = useTransform(landed, (t) => (assemble ? Math.min(1, t * 5) : 1));

  const external = card.link.href.startsWith("http");
  const sample = card.status === "Sample";

  return (
    <div ref={ref} className={styles.slot} style={{ "--order": order, zIndex: start.layer } as React.CSSProperties}>
      <motion.div className="h-full" style={{ transform, opacity }}>
        <article className={styles.card} data-art-hover>
          <motion.div
            className={cn(styles.media, "relative isolate overflow-hidden rounded-image")}
            data-shape={shape}
            style={{ "--p": drift } as React.ComponentProps<typeof motion.div>["style"]}
          >
            <div className={styles.picture}>
              {card.image ? (
                <Image src={card.image} alt="" fill sizes="(min-width: 901px) 380px, 100vw" className="object-cover" />
              ) : (
                <Artwork name={card.art} />
              )}
            </div>
            {sample && (
              <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-tag">
                Sample design
              </span>
            )}
            <span aria-hidden className={cn(styles.arrow, "absolute top-3 right-3 grid size-10 place-items-center rounded-button-sm bg-white text-ink shadow-tag")}>
              <ArrowRight className="size-4" />
            </span>
          </motion.div>

          <div className="flex flex-col px-3 pt-4 pb-2.5">
            <p className="flex items-center justify-between gap-3 text-[0.8125rem] text-mute">
              <span className="truncate">
                {card.category}
                {card.note && <span className="text-faint"> / {card.note}</span>}
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span aria-hidden className={cn("size-[7px] rounded-full", dot[card.status])} />
                {sample ? "Placeholder" : card.status}
              </span>
            </p>
            <h3 className="mt-1 text-h3 font-semibold">{card.name}</h3>
            <p className="mt-1.5 min-h-12 text-[0.9375rem] leading-6 text-mute">{card.summary}</p>
            <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
              {card.tags.map((tag) => (
                <li key={tag} className="rounded-chip border border-line bg-panel px-2.5 py-[0.3125rem] text-xs font-medium">
                  {tag}
                </li>
              ))}
            </ul>
            {/* this link stretches over the whole card */}
            <Link
              href={card.link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="mt-3.5 inline-flex items-center gap-1.5 self-start border-t border-transparent text-sm font-semibold underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-card hover:underline"
            >
              {card.link.label}
              <span className="sr-only">
                : {card.name}
                {external && " (opens in a new tab)"}
              </span>
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
        </article>
      </motion.div>
    </div>
  );
}
