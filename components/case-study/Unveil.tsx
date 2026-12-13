"use client";

import { useReveal } from "@/lib/use-reveal";

/**
 * Marks its content as seen the first time it is on screen (the site's own `useReveal`), so a
 * stylesheet can open it up: the black lesson band grows from a thin line in its middle. The
 * movement is CSS; this only flips `data-in`.
 */
export function Unveil({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>(0.1);
  return (
    <div ref={ref} data-unveil="" className={className}>
      {children}
    </div>
  );
}
