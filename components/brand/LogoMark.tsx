import { cn } from "@/lib/cn";
import { LEG, MONOGRAM, TILE } from "./paths";

interface LogoMarkProps {
  /** Use "dark" on dark backgrounds: the tile turns white. */
  background?: "light" | "dark";
  className?: string;
}

/**
 * The MR monogram. The M's right stem doubles as the R's stem, and the leg of the R
 * is the one spot of colour. Inside a `group` link the leg steps out on hover.
 */
export function LogoMark({ background = "light", className }: LogoMarkProps) {
  const dark = background === "dark";
  return (
    <svg viewBox="0 0 48 48" aria-hidden focusable="false" className={cn("shrink-0", className)}>
      <path d={TILE} className={dark ? "fill-white" : "fill-ink"} />
      <path d={MONOGRAM} className={dark ? "fill-ink" : "fill-white"} />
      <path
        d={LEG}
        className="fill-blue transition-transform duration-300 ease-brand group-hover:translate-x-[1.5px] group-hover:translate-y-[1.5px] motion-reduce:transition-none"
      />
    </svg>
  );
}
