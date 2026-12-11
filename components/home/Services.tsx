import { IsoScene } from "@/components/iso/IsoScene";
import { Reveal } from "@/components/ui/Reveal";
import { Tags } from "@/components/ui/Tags";
import { TiltCard } from "@/components/ui/TiltCard";
import { services } from "@/data/content";
import { cn } from "@/lib/cn";
import { toneSurface } from "@/lib/tones";

export function Services() {
  return (
    <section className="container-page py-24">
      <Reveal>
        <h2 className="h-section">What I do</h2>
        <p className="mt-4 max-w-xl text-lg text-muted">I design it, build it and show you how to run it.</p>
      </Reveal>

      <ul className="mt-12 grid gap-8 lg:grid-cols-2">
        {services.map((service, index) => (
          <li key={service.title}>
            <Reveal className="h-full" delay={(index % 2) * 0.08}>
              <TiltCard max={5} className="h-full">
                <article className="slab flex h-full flex-col overflow-hidden bg-white sm:flex-row">
                  <div className={cn("relative h-56 shrink-0 border-b-2 border-ink sm:h-auto sm:min-h-64 sm:w-[44%] sm:border-b-0 sm:border-r-2", toneSurface[service.tone])}>
                    <IsoScene name={service.scene} className="absolute inset-0 size-full p-3" />
                  </div>
                  <div className="flex flex-col justify-between gap-5 p-6">
                    <div>
                      <h3 className="text-2xl font-bold leading-tight">{service.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
                    </div>
                    <Tags items={service.tags} />
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
