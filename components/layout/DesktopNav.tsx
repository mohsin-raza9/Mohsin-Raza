"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navLinks, type NavHref } from "@/data/site";
import { cn } from "@/lib/cn";

interface DesktopNavProps {
  active: NavHref | null;
  onSelect: (href: NavHref) => void;
  className?: string;
}

/** Dark pill. The white highlight slides to whatever is hovered, then back to the current page. */
export function DesktopNav({ active, onSelect, className }: DesktopNavProps) {
  const [pointed, setPointed] = useState<NavHref | null>(null);
  const lit = pointed ?? active;
  const list = useRef<HTMLUListElement>(null);
  /* where the highlight sits; unknown until the links have been measured */
  const [pill, setPill] = useState<{ x: number; width: number } | null>(null);

  useEffect(() => {
    const node = list.current;
    if (!node) return;
    /* also reports once straight away, and again when fonts or widths change */
    const observer = new ResizeObserver(() => {
      const link = lit ? node.querySelector<HTMLElement>(`[data-href="${lit}"]`) : null;
      setPill(link?.offsetWidth ? { x: link.offsetLeft, width: link.offsetWidth } : null);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [lit]);

  return (
    <nav aria-label="Main" className={className}>
      <ul
        ref={list}
        className="relative flex items-center gap-0.5 rounded-button bg-ink p-1"
        onMouseLeave={() => setPointed(null)}
        onBlur={() => setPointed(null)}
      >
        {pill && (
          <li
            aria-hidden
            data-nav-pill
            className="absolute inset-y-1 left-0 rounded-chip bg-white transition-[translate,width] duration-300 ease-[cubic-bezier(0.34,1.25,0.64,1)] motion-reduce:transition-none"
            style={{ translate: `${pill.x}px 0`, width: pill.width }}
          />
        )}
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              data-href={link.href}
              aria-current={active === link.href ? "page" : undefined}
              onMouseEnter={() => setPointed(link.href)}
              onFocus={() => setPointed(link.href)}
              onClick={() => onSelect(link.href)}
              className={cn(
                "relative block rounded-chip px-3.5 py-[0.4375rem] text-sm font-medium transition-colors duration-300",
                lit === link.href ? "text-ink" : "text-line-2",
                /* before measuring (and without scripts) the link carries its own highlight */
                lit === link.href && !pill && "bg-white",
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
