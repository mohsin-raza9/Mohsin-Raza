import type { Metadata } from "next";
import Image from "next/image";
import { IsoScene } from "@/components/iso/IsoScene";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { education, experience, learning } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: site.intro,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`About ${site.name}`} intro={site.intro} />

      <div className="container-page grid gap-14 py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal>
            <h2 className="text-3xl font-bold">How I work</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              I learn best by building real projects, so I like to get something running early and improve it in small
              steps. My focus is Python, Django and machine learning, with Next.js for the parts people see.
            </p>
          </Reveal>

          <h2 className="mt-14 text-3xl font-bold">Experience</h2>
          <ol className="mt-6 space-y-6 border-l-2 border-ink pl-6">
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <span aria-hidden className="absolute -left-[33px] top-1.5 size-4 rounded-[4px] border-2 border-ink bg-marigold" />
                <Reveal>
                  <h3 className="text-xl font-bold">{job.role}</h3>
                  <p className="font-medium">{job.company}</p>
                  <p className="text-sm text-muted">{job.period}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-muted">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-8">
          <TiltCard max={7}>
            {/* Set `photo` in data/site.ts to show your picture here. */}
            <div className="slab relative aspect-square overflow-hidden bg-cobalt">
              {site.photo ? (
                <Image src={site.photo} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 440px, 100vw" className="object-cover" />
              ) : (
                <IsoScene name="blocks" className="absolute inset-0 size-full p-6" />
              )}
            </div>
          </TiltCard>

          <div className="slab bg-white p-6">
            <h2 className="text-2xl font-bold">Education</h2>
            <p className="mt-3 font-medium">{education.degree}</p>
            <p className="text-muted">{education.school}</p>
          </div>

          <div className="slab bg-mint p-6">
            <h2 className="text-2xl font-bold">Learning now</h2>
            <ul className="mt-3 space-y-1 font-medium">
              {learning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
