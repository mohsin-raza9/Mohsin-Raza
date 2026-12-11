"use client";

/**
 * The name across the foot of the site, with glossy shapes on teal (the same
 * family as the picture behind the big home statement) moving left to right
 * behind the letters. The letters are an SVG outline used as a
 * mask, so the name is always exactly as wide as the page: one line on wide
 * screens, two stacked lines on phones.
 *
 * `public/footer-fill.webp` is a 6:1 strip whose right edge continues into its
 * left edge. Two copies sit side by side and travel one copy's width, so the
 * loop has no seam. Strip: scripts/make-footer-fill.py. Outlines: scripts/build-assets.py.
 */
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/use-reveal";
import styles from "./big-name.module.css";

/** One moving strip, in the units of the outline (1000 wide). */
interface Strip {
  y: number;
  width: number;
  /** Time for one full copy to pass. */
  seconds: number;
}

const wide = { height: 155.1, strips: [{ y: -36, width: 1370, seconds: 34 }] };

const stacked = {
  height: 676.7,
  strips: [
    { y: -14, width: 1800, seconds: 30 },
    { y: 275, width: 2520, seconds: 38 },
  ],
};

const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(2)}%`;

function Name({ height, strips, className }: { height: number; strips: Strip[]; className: string }) {
  const ref = useReveal<HTMLDivElement>(0.3);

  return (
    <div ref={ref} aria-hidden className={cn(styles.name, className)}>
      <div data-reveal="" className={styles.lift}>
        {strips.map((strip) => (
          <div
            key={strip.y}
            className={styles.track}
            style={{
              top: percent(strip.y, height),
              height: percent(strip.width / 6, height),
              width: percent(strip.width * 2, 1000),
              animationDuration: `${strip.seconds}s`,
            }}
          >
            {[0, 1].map((copy) => (
              // eslint-disable-next-line @next/next/no-img-element -- decorative, already sized and compressed
              <img key={copy} src="/footer-fill.webp" alt="" width={2400} height={400} loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BigName({ className }: { className?: string }) {
  return (
    <div className={cn(className)}>
      <Name {...wide} className={cn(styles.wide, "max-phone:hidden")} />
      <Name {...stacked} className={cn(styles.stacked, "phone:hidden")} />
    </div>
  );
}
