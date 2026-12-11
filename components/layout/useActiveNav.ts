"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks, type NavHref } from "@/data/site";

/**
 * Which nav item the white pill sits on.
 * Home and Services share one page, so on "/" it follows the scroll position.
 */
export function useActiveNav() {
  const pathname = usePathname();
  const [section, setSection] = useState<"/" | "/#services">("/");

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => {
      const services = document.getElementById("services");
      if (!services) {
        // The section is not on the page yet: follow the address bar instead.
        setSection(window.location.hash === "#services" ? "/#services" : "/");
        return;
      }
      const { top, bottom } = services.getBoundingClientRect();
      const probe = window.innerHeight * 0.4;
      setSection(top <= probe && bottom > probe ? "/#services" : "/");
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname]);

  const page = navLinks.find(
    (link) => link.href !== "/" && (pathname === link.href || pathname.startsWith(`${link.href}/`)),
  );
  const active: NavHref | null = pathname === "/" ? section : (page?.href ?? null);

  /** Moves the pill at once when a link on the home page is clicked. */
  const select = (href: NavHref) => {
    if (href === "/" || href === "/#services") setSection(href);
  };

  return { active, select };
}
