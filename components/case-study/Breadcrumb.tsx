import Link from "next/link";
import styles from "./case-study-hero.module.css";

/** "Case studies / Project name": the first part goes back to the list, the last is the page you are on. */
export function Breadcrumb({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol>
        <li>
          <Link href="/case-studies">Case studies</Link>
        </li>
        <li aria-current="page">{name}</li>
      </ol>
    </nav>
  );
}
