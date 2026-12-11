import { cn } from "@/lib/cn";
import { WORDMARK_FILL, WORDMARK_S, WORDMARK_VIEWBOX } from "./paths";

/** "MOHSIN" in drawn letters. Takes the current text colour. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} aria-hidden focusable="false" className={cn("w-auto", className)}>
      <path d={WORDMARK_FILL} fill="currentColor" />
      <path d={WORDMARK_S} fill="none" stroke="currentColor" strokeWidth="3.6" />
    </svg>
  );
}
