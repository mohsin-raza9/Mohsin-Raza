import styles from "./hero.module.css";

const blobs = [
  { tint: "var(--color-lavender)", place: "-top-[18%] -left-[16%]", delay: 0 },
  { tint: "var(--color-sky)", place: "-top-[22%] -right-[14%]", delay: -4 },
  { tint: "var(--color-cream)", place: "-bottom-[12%] -left-[10%]", delay: -8 },
  { tint: "var(--color-blush)", place: "-right-[12%] -bottom-[8%]", delay: -12 },
];

/** Soft lavender, blue, cream and pink wash, with the two thin column lines. */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {blobs.map((blob) => (
        <div
          key={blob.tint}
          className={`${styles.blob} ${blob.place}`}
          style={{ "--tint": blob.tint, "--delay": `${blob.delay}s` } as React.CSSProperties}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-white" />
      <div className="absolute inset-y-0 left-[max(1.25rem,calc(50%-37.5rem))] w-px bg-ink/6" />
      <div className="absolute inset-y-0 right-[max(1.25rem,calc(50%-37.5rem))] w-px bg-ink/6" />
    </div>
  );
}
