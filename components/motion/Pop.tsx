"use client";

import { useReveal } from "@/lib/use-reveal";

/** Springs a small item into place as it enters the screen, one after another. */
export function Pop({ index, children, className }: { index: number; children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>(0.6);

  return (
    <div ref={ref} data-reveal="pop" className={className} style={{ "--delay": `${0.03 + index * 0.035}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}
