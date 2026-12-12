"use client";

import { usePathname } from "next/navigation";
import { navLinks, type NavHref } from "@/data/site";

/** Which nav item the white pill sits on: the page you are on. */
export function useActiveNav() {
  const pathname = usePathname();

  const page = navLinks.find(
    (link) => link.href !== "/" && (pathname === link.href || pathname.startsWith(`${link.href}/`)),
  );
  const active: NavHref | null = pathname === "/" ? "/" : (page?.href ?? null);

  /** The pill follows the address bar, so a click needs nothing extra. */
  const select = (href: NavHref) => {
    void href;
  };

  return { active, select };
}
