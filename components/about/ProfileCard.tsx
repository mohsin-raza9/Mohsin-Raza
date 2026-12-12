import { LogoMark } from "@/components/brand/LogoMark";
import { aboutProfile } from "@/data/about";
import styles from "./about-hero.module.css";

/** The dark card in the middle of the About hero: who I am at a glance. */
export function ProfileCard() {
  const { name, role, status, facts } = aboutProfile;

  return (
    <div className={styles.profile}>
      <div className="flex items-start justify-between gap-3">
        <LogoMark background="dark" className="size-[2.875rem]" />
        <p className={styles.status}>
          <span aria-hidden className="size-1.5 rounded-full bg-[#5ee08a]" />
          {status}
        </p>
      </div>

      <p className={styles.name}>
        {name.map((part) => (
          <span key={part} className="block">
            {part}
          </span>
        ))}
      </p>
      <p className="mt-2 text-[0.9375rem] text-on-dark-mute">{role}</p>

      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
