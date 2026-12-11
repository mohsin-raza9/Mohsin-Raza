import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

interface LogoProps {
  /** Use "dark" when the logo sits on a dark background. */
  background?: "light" | "dark";
  className?: string;
}

/**
 * Monogram, full name and the line under it. The capitals M and R stand taller than the
 * small letters after them, the same way the name is set in the footer.
 */
export function Logo({ background = "light", className }: LogoProps) {
  const dark = background === "dark";
  return (
    <span className={cn("inline-flex items-center gap-2.5", dark ? "text-white" : "text-ink", className)}>
      <LogoMark background={background} className="size-9" />
      <span className="flex flex-col gap-[0.3125rem]">
        <span className="text-[1.0625rem] leading-none font-bold tracking-[-0.035em]">{site.name}</span>{" "}
        <span
          className={cn(
            "text-[0.625rem] leading-none font-medium tracking-[-0.005em] whitespace-nowrap",
            dark ? "text-on-dark-mute" : "text-mute-deep",
          )}
        >
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
