import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { CtaPanel } from "./CtaPanel";
import { Logo } from "./Logo";

const link = "inline-flex min-h-9 items-center gap-1.5 text-white/80 transition-colors hover:text-marigold";

export function Footer() {
  const socials = site.socials.filter((social) => social.href);

  return (
    <>
      <CtaPanel />
      <footer className="bg-ink pt-16 text-white">
        <div className="container-page">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
            <div>
              <Logo className="size-12" />
              <p className="mt-5 max-w-sm font-display text-3xl font-bold leading-tight">{site.headline}</p>
            </div>

            <nav aria-label="Footer">
              <h2 className="font-sans text-sm font-semibold tracking-normal">Pages</h2>
              <ul className="mt-3">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="font-sans text-sm font-semibold tracking-normal">Elsewhere</h2>
              <ul className="mt-3">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} target="_blank" rel="noreferrer" className={link}>
                      {social.label}
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`} className={`${link} break-all`}>
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap justify-between gap-2 border-t border-white/20 py-6 text-sm text-white/70">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <p>Built in {site.location}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
