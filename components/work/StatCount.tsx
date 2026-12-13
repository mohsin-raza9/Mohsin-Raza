"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface StatCountProps {
  value: number;
  /** Seconds to wait before counting, so it starts as the number fades in. */
  delay?: number;
}

/**
 * A number that counts up from zero and stops on its real value. It starts as soon as the number
 * is on screen, including when it is already there as the page loads (the home page's CountUp only
 * counts numbers that start below the fold). The server sends the real number, so without scripts
 * or with reduced motion nothing is ever shown but the final value.
 */
export function StatCount({ value, delay = 0 }: StatCountProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();

  /* the number is still faded out when scripts load, so resetting it to zero is never seen */
  useEffect(() => {
    const node = ref.current;
    if (node && !still) node.textContent = "0";
  }, [still]);

  useEffect(() => {
    const node = ref.current;
    if (!node || !seen || still) return;
    const run = animate(0, value, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => (node.textContent = String(Math.round(n))),
      onComplete: () => (node.textContent = String(value)),
    });
    return () => {
      run.stop();
      node.textContent = String(value);
    };
  }, [seen, still, value, delay]);

  return <span ref={ref}>{value}</span>;
}
