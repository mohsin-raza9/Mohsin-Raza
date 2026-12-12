import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { aboutCta } from "@/data/about";
import styles from "./about-cta.module.css";

/** The last section of the page: black, left aligned, one main action and two quiet ones. */
export function AboutCta() {
  return (
    <section aria-label="Book a free audit" className={styles.section}>
      <div className="wrap">
        <SplitText text={aboutCta.heading} faint={aboutCta.faint} faintClassName="text-on-dark-mute" className={styles.title} />

        <Reveal index={1}>
          <p className={styles.text}>{aboutCta.text}</p>
        </Reveal>

        <Reveal index={2} className={styles.buttons}>
          <Button href={aboutCta.primary.href} variant="light" arrow>
            {aboutCta.primary.label}
          </Button>
          <Button href={aboutCta.whatsapp.href} variant="ghost">
            {aboutCta.whatsapp.label}
          </Button>
          <Button href={aboutCta.email.href} variant="ghost">
            {aboutCta.email.label}
          </Button>
        </Reveal>

        <Reveal index={3}>
          <p className={styles.more}>
            {aboutCta.more.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <a key={link.href} href={link.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                  {link.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              );
            })}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
