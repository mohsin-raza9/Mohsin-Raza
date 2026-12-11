"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Counts up once as it appears. The server sends the final number. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const waiting = useRef(false);

  // Only rewind to zero if the number is still below the screen.
  useEffect(() => {
    const node = ref.current;
    if (!node || still || node.getBoundingClientRect().top < window.innerHeight) return;
    waiting.current = true;
    node.textContent = "0";
  }, [still]);

  useEffect(() => {
    const node = ref.current;
    if (!node || !seen || !waiting.current) return;
    const run = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (n) => (node.textContent = String(Math.round(n))),
    });
    return () => run.stop();
  }, [seen, value]);

  return <span ref={ref}>{value}</span>;
}
