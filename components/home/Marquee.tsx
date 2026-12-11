import { Logo } from "@/components/layout/Logo";
import { marqueeItems } from "@/data/content";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className={hidden ? "marquee-copy flex shrink-0" : "flex shrink-0 flex-wrap justify-center"} aria-hidden={hidden}>
      {marqueeItems.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap pr-8 font-display text-xl font-bold sm:text-2xl">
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
        <div className="marquee-track flex w-max animate-marquee">
          <div className="flex shrink-0">
            <Row />
            <Row hidden />
          </div>
          <div className="marquee-copy flex shrink-0" aria-hidden="true">
            <Row hidden />
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
