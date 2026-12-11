import { Logo } from "@/components/layout/Logo";
import { marqueeItems } from "@/data/content";
import { cn } from "@/lib/cn";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      className={cn(
        "flex shrink-0",
        hidden
          ? "motion-reduce:hidden"
          : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3 motion-reduce:px-6",
      )}
      aria-hidden={hidden}
    >
      {marqueeItems.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 whitespace-nowrap pr-8 font-display text-xl font-bold motion-reduce:gap-3 motion-reduce:whitespace-normal motion-reduce:pr-3 sm:text-2xl"
        >
          {item}
          <Logo className="size-6 shrink-0" />
        </li>
      ))}
    </ul>
  );
}

/** Endless strip. It slides by half its width, so the two halves must match. */
export function Marquee() {
  return (
    <section aria-label="Teams and projects" className="overflow-hidden py-6">
      <div className="marquee -mx-4 -rotate-[1.2deg] border-y-2 border-ink bg-marigold py-4">
        <div className="marquee-track flex w-max animate-marquee motion-reduce:w-auto motion-reduce:justify-center">
          <div className="flex shrink-0 motion-reduce:shrink">
            <Row />
            <Row hidden />
          </div>
          <div className="flex shrink-0 motion-reduce:hidden" aria-hidden="true">
            <Row hidden />
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
