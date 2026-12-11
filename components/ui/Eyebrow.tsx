import { cn } from "@/lib/cn";

/** Small pill that sits above a section heading. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-label font-medium",
        className,
      )}
    >
      <span aria-hidden className="size-2 rounded-full bg-green" />
      {children}
    </p>
  );
}
