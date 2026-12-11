"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks each section and the footer with `data-paused` while it is off screen,
 * which stops its looping CSS animations. Only what can be seen costs anything.
 */
export function PauseOffscreen() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute("data-paused", !entry.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    document.querySelectorAll("main section, body footer").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
