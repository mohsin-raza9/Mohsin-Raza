import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { services } from "@/data/services";
import { navLinks, site } from "@/data/site";
import { BigName } from "./BigName";
import styles from "./footer.module.css";

/** A detail that has not been supplied yet, shown so it is clear where it goes. */
function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className={styles.placeholder}>{children}</span>;
}

export function Footer() {
  const socials = site.socials.filter((social) => social.href || site.showPlaceholders);

  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <Reveal className={styles.intro}>
            <Link href="/" aria-label={`${site.name} ${site.tagline}, home`} className="group inline-flex rounded-button-sm">
              <Logo background="dark" />
            </Link>
            <SplitText
              text="Let’s build what"
              faint="your business needs."
              faintClassName="text-on-dark-mute"
              stacked
              className="mt-8 text-[clamp(1.875rem,2.8vw,2.5rem)] font-semibold"
            />
            <p className="mt-5 max-w-[26rem] text-on-dark-mute">{site.description}</p>
          </Reveal>

          <Reveal index={1}>
            <nav aria-label="Footer">
              <h3 className={styles.label}>Pages</h3>
              <ul className={styles.list}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal index={2}>
            <h3 className={styles.label}>Services</h3>
            <ul className={styles.list}>
              {services.map((service) => (
                <li key={service.title}>
                  <Link href="/#services" className={styles.link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={3} className={styles.contact}>
            <h3 className={styles.label}>Contact</h3>
            <ul className={styles.list}>
              <li>
                {site.email ? (
                  <a href={`mailto:${site.email}`} className={styles.link}>
                    {site.email}
                  </a>
                ) : (
                  <Placeholder>Add your email</Placeholder>
                )}
              </li>
              {(site.whatsapp || site.showPlaceholders) && (
                <li>
                  {site.whatsapp ? (
                    <a
                      href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.link}
                    >
                      WhatsApp {site.whatsapp}
                    </a>
                  ) : (
                    <Placeholder>Add your WhatsApp number</Placeholder>
                  )}
                </li>
              )}
              <li className="text-on-dark-mute">{site.location}</li>
            </ul>

            <h3 className={`${styles.label} mt-8`}>Social</h3>
            <ul className={styles.list}>
              {socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noreferrer" className={styles.link}>
                      {social.label}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  ) : (
                    <Placeholder>Add your {social.label} link</Placeholder>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <BigName className={styles.name} />

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="#top" className={styles.up}>
            Back to top
            <span aria-hidden>
              <ArrowUp className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
