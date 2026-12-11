import { intro, stats, tools } from "@/data/strip";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";
import styles from "./home.module.css";

const swatches = ["bg-blue", "bg-green", "bg-orange", "bg-purple", "bg-pink", "bg-yellow"];

function ToolGroup({ copy }: { copy?: boolean }) {
  return (
    <ul className={styles.group} aria-hidden={copy || undefined}>
      {tools.map((tool, index) => {
        const swatch = swatches[index % swatches.length];
        return (
          <li key={tool} className="flex items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden
              className={cn(
                "grid size-[1.375rem] place-items-center rounded-[0.375rem] text-xs font-bold uppercase",
                swatch,
                swatch === "bg-yellow" ? "text-ink" : "text-white",
              )}
            >
              {tool[0]}
            </span>
            <span className="text-xl font-semibold tracking-[-0.03em]">{tool}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** One line about the work, counted facts, then the tools in a moving row. */
export function TrustStrip() {
  return (
    <section aria-label="In short">
      {/* the thin column lines carry on from the hero */}
      <div className="relative">
        <div aria-hidden className="absolute inset-y-0 left-[max(1.25rem,calc(50%-37.5rem))] w-px bg-ink/6" />
        <div aria-hidden className="absolute inset-y-0 right-[max(1.25rem,calc(50%-37.5rem))] w-px bg-ink/6" />
        <div className="wrap">
          <div className="grid items-center gap-x-8 gap-y-6 border-t border-line px-4 pt-7 pb-10 desk:grid-cols-[minmax(0,31rem)_1fr] desk:px-0">
            <p className="max-w-[31rem] text-[clamp(1.0625rem,1.6vw,1.3125rem)] leading-[1.35] font-medium tracking-[-0.02em]">
              {intro}
            </p>
            <dl className="grid grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn("flex flex-col-reverse justify-end gap-0.5 px-3 tablet:px-6", index ? "border-l border-line" : "pl-0!")}
                >
                  <dt className="text-[0.8125rem] leading-snug text-mute">{stat.label}</dt>
                  <dd className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-semibold tracking-[-0.045em] tabular-nums">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="border-y border-line py-[1.875rem]">
        <div className="wrap">
          <div className="flex flex-col gap-4 px-4 tablet:flex-row tablet:items-center tablet:gap-8 desk:px-0">
            <h2 className="shrink-0 text-label leading-snug! font-medium tracking-[0.02em]! text-mute tablet:w-[7.5rem]">
              Tools behind the work
            </h2>
            <div className={cn(styles.marquee, "min-w-0 flex-1")}>
              <div className={styles.track}>
                <ToolGroup />
                <ToolGroup copy />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
