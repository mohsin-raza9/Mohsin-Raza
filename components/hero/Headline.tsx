import styles from "./hero.module.css";

/**
 * The headline is cut where it may break, so it can rise line by line.
 * Wide screens: "Websites and AI that / grow your business."
 * Phones:       "Websites and AI / that grow your / business."
 */
const parts = [
  { text: "Websites and AI", narrow: 0.08, wide: 0.08, after: "break-narrow" },
  { text: "that", narrow: 0.22, wide: 0.08, after: "break-wide" },
  { text: "grow your", narrow: 0.22, wide: 0.22, after: "break-narrow" },
  { text: "business.", narrow: 0.36, wide: 0.22, after: null },
] as const;

export function Headline({ id }: { id: string }) {
  return (
    <h1 id={id} className="mt-6 text-hero font-semibold max-[24rem]:text-[11vw]">
      {parts.map((part) => (
        <span key={part.text}>
          <span className={styles.mask}>
            <span
              className={styles.line}
              style={{ "--d-narrow": `${part.narrow}s`, "--d-wide": `${part.wide}s` } as React.CSSProperties}
            >
              {part.text}
            </span>
          </span>{" "}
          {part.after === "break-narrow" && <br className="phone:hidden" />}
          {part.after === "break-wide" && <br className="max-phone:hidden" />}
        </span>
      ))}
    </h1>
  );
}
