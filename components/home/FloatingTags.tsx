import Link from "next/link";
import { projects, type Tone } from "@/data/projects";
import { cn } from "@/lib/cn";

const colors: Record<Tone, string> = {
  cobalt: "bg-white text-ink",
  marigold: "bg-marigold text-ink",
  mint: "bg-mint text-ink",
  coral: "bg-coral text-ink",
  ink: "bg-ink text-white",
};

/** Where each speech bubble sits around the hero scene, and where its tail points. */
const spots = [
  { place: "left-[26%] top-[-4%]", tail: "left-5" },
  { place: "right-[0%] top-[14%]", tail: "right-5" },
  { place: "left-[0%] bottom-[10%]", tail: "left-8" },
  { place: "right-[4%] bottom-[0%]", tail: "right-8" },
];

export function FloatingTags() {
  return (
    <>
      {projects.slice(0, spots.length).map((project, index) => (
        <div
          key={project.slug}
          className={cn("absolute animate-bob", spots[index].place)}
          style={{ animationDelay: `${index * -1.3}s` }}
        >
          <Link
            href={`/case-studies/${project.slug}`}
            aria-label={`${project.name} case study`}
            className={cn(
              "relative block rounded-full border-2 border-ink px-3.5 py-1.5 text-xs font-semibold shadow-[3px_3px_0_var(--color-ink)] transition-transform hover:scale-105 sm:text-sm",
              colors[project.tone],
            )}
          >
            {project.handle}
            <span
              aria-hidden
              className={cn("absolute -bottom-[7px] size-3 rotate-45 border-b-2 border-r-2 border-ink bg-inherit", spots[index].tail)}
            />
          </Link>
        </div>
      ))}
    </>
  );
}
