import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";
import { Wordmark } from "./Wordmark";

interface LogoProps {
  /** Use "dark" when the logo sits on a dark background. */
  background?: "light" | "dark";
  className?: string;
}

/** Monogram and name together. */
export function Logo({ background = "light", className }: LogoProps) {
  const dark = background === "dark";
  return (
    <span className={cn("inline-flex items-center gap-2.5", dark ? "text-white" : "text-ink", className)}>
      <LogoMark background={background} className="size-9" />
      <span className="flex flex-col gap-1">
        <Wordmark className="h-[0.8125rem]" />
        <span className={cn("text-[0.71875rem] leading-none font-medium tracking-normal", dark ? "text-on-dark-mute" : "text-mute")}>
          {site.lastName}
        </span>
      </span>
    </span>
  );
}
