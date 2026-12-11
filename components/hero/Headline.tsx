import styles from "./hero.module.css";

/**
 * Word by word, so each can sharpen in turn. Where the lines break:
 * Wide screens: "Websites and AI that / grow your business."
 * Phones:       "Websites and AI / that grow your / business."
 */
const words: { text: string; after?: "break-narrow" | "break-wide" }[] = [
  { text: "Websites" },
  { text: "and" },
  { text: "AI", after: "break-narrow" },
  { text: "that", after: "break-wide" },
  { text: "grow" },
  { text: "your", after: "break-narrow" },
  { text: "business." },
];

export function Headline({ id }: { id: string }) {
  return (
    <h1 id={id} className="mt-6 text-hero font-semibold max-[24rem]:text-[11vw]">
      {words.map((word, index) => (
        <span key={word.text}>
          <span className={styles.word} style={{ "--delay": `${0.08 + index * 0.05}s` } as React.CSSProperties}>
            {word.text}
          </span>{" "}
          {word.after === "break-narrow" && <br className="phone:hidden" />}
          {word.after === "break-wide" && <br className="max-phone:hidden" />}
        </span>
      ))}
    </h1>
  );
}
