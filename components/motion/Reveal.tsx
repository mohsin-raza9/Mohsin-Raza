"use client";

import { useReveal } from "@/lib/use-reveal";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Position in a group, used to stagger neighbours. */
  index?: number;
}

/** Fades content up once as it enters the screen. */
export function Reveal({ children, className, index = 0 }: RevealProps) {
  const ref = useReveal<HTMLDivElement>(0.15);

  return (
    <div ref={ref} data-reveal="up" className={className} style={{ "--delay": `${index * 0.07}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}
