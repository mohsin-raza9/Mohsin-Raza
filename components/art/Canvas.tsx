import styles from "./art.module.css";

/**
 * Every illustration is drawn on a 400 x 400 canvas and cropped to the card it
 * sits in, so keep anything important inside x 55-345 and y 70-330.
 */
export function Canvas({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className={styles.art} aria-hidden="true">
      <rect width="400" height="400" fill={bg} />
      {children}
    </svg>
  );
}

export const layer = { back: styles.back, mid: styles.mid, front: styles.front };
