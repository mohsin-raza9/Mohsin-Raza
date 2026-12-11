import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { education, experience, learning } from "@/data/content";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

interface CalloutProps {
  className?: string;
  surface: string;
  delay?: number;
  children: React.ReactNode;
}

function Callout({ className, surface, delay, children }: CalloutProps) {
  return (
    <Reveal className={className} delay={delay}>
      <TiltCard max={5} className="h-full">
        <div className={cn("slab flex h-full flex-col justify-between gap-8 p-7", surface)}>{children}</div>
      </TiltCard>
    </Reveal>
  );
}

/** Things a visitor can check, shown as large blocks. */
export function Highlights() {
  const live = projects.filter((project) => project.liveUrl);

  return (
    <section className="container-page py-24">
      <Reveal>
        <h2 className="h-section">Proof you can open</h2>
        <p className="mt-4 max-w-xl text-lg text-muted">Demos that run in your browser, and the work behind them.</p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-6">
        <Callout className="lg:col-span-4" surface="bg-cobalt text-white">
          <p className="flex items-end gap-4">
            <span className="font-display text-[7rem] font-extrabold leading-[0.8]">{live.length}</span>
            <span className="font-display text-2xl font-bold leading-tight">
              machine learning apps
              <br />
              live right now
            </span>
          </p>
          <ul className="flex flex-wrap gap-3">
            {live.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-marigold"
                >
                  Open {project.name}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </Callout>

        <Callout className="lg:col-span-2" surface="bg-marigold" delay={0.08}>
          <p className="font-display text-3xl font-extrabold leading-tight">I teach web development too</p>
          <p className="leading-relaxed">
            Instructor and lab assistant at {experience[0].company}, so you get work that is explained, not just handed
            over.
          </p>
        </Callout>

        <Callout className="lg:col-span-2" surface="bg-mint">
          <p className="font-display text-3xl font-extrabold leading-tight">Learning now</p>
          <ul className="space-y-1 font-medium">
            {learning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Callout>

        <Callout className="lg:col-span-4" surface="bg-white" delay={0.08}>
          <p className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            Python and Django behind it, Next.js in front of it
          </p>
          <p className="max-w-xl leading-relaxed text-muted">
            Studying {education.degree} at {education.school} while working as a software engineer.
          </p>
        </Callout>
      </div>
    </section>
  );
}
