"use client";

/**
 * The name across the foot of the site, with the project illustrations showing
 * through the letters. It is drawn as SVG so it is always exactly as wide as the
 * page: one line on wide screens, two stacked lines on phones.
 *
 * `public/wordmark-fill.jpg` is a 6:1 strip of the illustrations.
 */
import { useId, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface Line {
  text: string;
  size: number;
  baseline: number;
  /** Where the picture sits behind this line, and how far it pans. */
  image: { y: number; width: number; from: number; to: number };
}

interface Layout {
  height: number;
  lines: Line[];
}

const wide: Layout = {
  height: 112,
  lines: [{ text: "MOHSIN RAZA", size: 148.8, baseline: 108, image: { y: -58, width: 1370, from: -30, to: -340 } }],
};

const stacked: Layout = {
  height: 476,
  lines: [
    { text: "MOHSIN", size: 255, baseline: 185, image: { y: -8, width: 1230, from: 0, to: -220 } },
    { text: "RAZA", size: 382, baseline: 471, image: { y: 190, width: 1740, from: -720, to: -500 } },
  ],
};

const COLUMNS = 12;

function Picture({ line, progress, still }: { line: Line; progress: MotionValue<number>; still: boolean }) {
  const { y, width, from, to } = line.image;
  const x = useTransform(progress, (at) => (still ? (from + to) / 2 : from + (to - from) * at));
  return <motion.image href="/wordmark-fill.jpg" y={y} width={width} height={width / 6} style={{ x }} />;
}

function Name({ layout, className }: { layout: Layout; className: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  return (
    <div ref={ref} aria-hidden className={className}>
      <motion.svg
        viewBox={`0 0 1000 ${layout.height}`}
        className="block h-auto w-full"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
      >
        <defs>
          {layout.lines.map((line, index) => (
            <clipPath key={line.text} id={`letters-${id}-${index}`}>
              <text
                x="0"
                y={line.baseline}
                fontSize={line.size}
                fontWeight="800"
                textLength="1000"
                lengthAdjust="spacingAndGlyphs"
                className="font-sans tracking-[-0.04em]"
              >
                {line.text}
              </text>
            </clipPath>
          ))}
          {/* the letters arrive column by column */}
          <mask id={`rise-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height={layout.height}>
            {Array.from({ length: COLUMNS }, (_, index) => (
              <motion.rect
                key={index}
                data-reveal
                x={(index * 1000) / COLUMNS}
                width={1000 / COLUMNS + 1}
                height={layout.height}
                fill="#fff"
                variants={{ hidden: { y: layout.height }, shown: { y: 0 } }}
                transition={{ duration: 1, delay: index * 0.055, ease: EASE }}
              />
            ))}
          </mask>
        </defs>
        <g mask={`url(#rise-${id})`}>
          {layout.lines.map((line, index) => (
            <g key={line.text} clipPath={`url(#letters-${id}-${index})`}>
              <Picture line={line} progress={scrollYProgress} still={still} />
            </g>
          ))}
        </g>
      </motion.svg>
    </div>
  );
}

export function BigName({ className }: { className?: string }) {
  return (
    <div className={cn(className)}>
      <Name layout={wide} className="max-phone:hidden" />
      <Name layout={stacked} className="phone:hidden" />
    </div>
  );
}
