import styles from "./float-tag.module.css";

interface FloatTagProps {
  children: React.ReactNode;
  color: string;
  /** Text colour, for light tags. */
  text?: string;
  delay?: number;
  /** Horizontal position of the little tail, for example "62%". */
  tail?: string;
}

export function FloatTag({ children, color, text, delay = 0, tail }: FloatTagProps) {
  return (
    <span
      className={styles.tag}
      style={{ "--tag": color, "--ink-on-tag": text, "--delay": `${delay}s`, "--tail": tail } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
