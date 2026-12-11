"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { navAction, navLinks, type NavHref } from "@/data/site";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

export const MOBILE_MENU_ID = "mobile-menu";

/** Three bars that fold into a cross. */
export function MenuIcon({ open }: { open: boolean }) {
  const bar = "absolute left-0 h-[1.5px] w-4 rounded-full bg-ink transition-all duration-300 ease-brand";
  return (
    <span aria-hidden className="relative block h-[11.5px] w-4">
      <span className={cn(bar, open ? "top-[5px] rotate-45" : "top-0")} />
      <span className={cn(bar, "top-[5px]", open && "opacity-0")} />
      <span className={cn(bar, open ? "top-[5px] -rotate-45" : "top-[10px]")} />
    </span>
  );
}

interface MobileMenuProps {
  open: boolean;
  active: NavHref | null;
  onSelect: (href: NavHref) => void;
}

/** Drops over the page under the header, so nothing below it moves. */
export function MobileMenu({ open, active, onSelect }: MobileMenuProps) {
  const still = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={MOBILE_MENU_ID}
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={{ duration: still ? 0 : 0.45, ease: EASE }}
          className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-white shadow-lift nav:hidden"
        >
          <nav
            aria-label="Mobile"
            className="wrap flex max-h-[calc(100dvh-var(--spacing-header))] flex-col overflow-y-auto border-t border-line pt-2.5 pb-5"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "page" : undefined}
                onClick={() => onSelect(link.href)}
                className={cn(
                  "border-b border-line py-3 text-[1.75rem] leading-tight font-semibold tracking-[-0.04em]",
                  active === link.href && "text-mute",
                )}
              >
                {link.label}
                {active === link.href && <span aria-hidden className="ml-3 inline-block size-2 rounded-full bg-blue align-middle" />}
              </Link>
            ))}
            <Button href={navAction.href} arrow className="mt-4 shrink-0" onClick={() => onSelect(navAction.href)}>
              {navAction.label}
            </Button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
