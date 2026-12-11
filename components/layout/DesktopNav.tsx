"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks, type NavHref } from "@/data/site";
import { cn } from "@/lib/cn";
import { SPRING } from "@/lib/motion";

interface DesktopNavProps {
  active: NavHref | null;
  onSelect: (href: NavHref) => void;
  className?: string;
}

/** Dark pill. The white highlight slides to whatever is hovered, then back to the current page. */
export function DesktopNav({ active, onSelect, className }: DesktopNavProps) {
  const [pointed, setPointed] = useState<NavHref | null>(null);
  const lit = pointed ?? active;

  return (
    <nav aria-label="Main" className={className}>
      <motion.ul
        layoutRoot
        className="flex items-center gap-0.5 rounded-button bg-ink p-1"
        onMouseLeave={() => setPointed(null)}
        onBlur={() => setPointed(null)}
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active === link.href ? "page" : undefined}
              onMouseEnter={() => setPointed(link.href)}
              onFocus={() => setPointed(link.href)}
              onClick={() => onSelect(link.href)}
              className={cn(
                "relative block rounded-chip px-3.5 py-[0.4375rem] text-sm font-medium transition-colors duration-300",
                lit === link.href ? "text-ink" : "text-line-2",
              )}
            >
              {lit === link.href && (
                <motion.span
                  aria-hidden
                  data-nav-pill
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-chip bg-white"
                  transition={SPRING}
                />
              )}
              <span className="relative">{link.label}</span>
            </Link>
          </li>
        ))}
      </motion.ul>
    </nav>
  );
}
