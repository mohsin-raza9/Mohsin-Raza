"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { navAction, site, type NavHref } from "@/data/site";
import { DesktopNav } from "./DesktopNav";
import { MenuIcon, MOBILE_MENU_ID, MobileMenu } from "./MobileMenu";
import { useActiveNav } from "./useActiveNav";

export function Header() {
  const pathname = usePathname();
  const { active, select } = useActiveNav();
  // Remembering the page the menu was opened on closes it by itself after navigation.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const menuButton = useRef<HTMLButtonElement>(null);

  const close = () => setOpenedOn(null);
  const choose = (href: NavHref) => {
    close();
    select(href);
  };

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 58.8125rem)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedOn(null);
      menuButton.current?.focus();
    };
    const onResize = () => desktop.matches && setOpenedOn(null);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-line bg-white/82 backdrop-blur-lg backdrop-saturate-[1.4]">
      <div className="wrap grid h-header grid-cols-[1fr_auto] items-center gap-5 nav:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={`${site.name} ${site.tagline}, home`} className="group flex justify-self-start" onClick={() => choose("/")}>
          <Logo />
        </Link>

        <DesktopNav active={active} onSelect={select} className="hidden nav:block" />

        <div className="hidden justify-self-end nav:block">
          <Button href={navAction.href} size="sm" arrow>
            {navAction.label}
          </Button>
        </div>

        <button
          ref={menuButton}
          type="button"
          className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-button border border-line bg-white nav:hidden"
          aria-expanded={open}
          aria-controls={MOBILE_MENU_ID}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenedOn(open ? null : pathname)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      <MobileMenu open={open} active={active} onSelect={choose} />
    </header>
  );
}
