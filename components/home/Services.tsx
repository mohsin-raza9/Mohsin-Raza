import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { services, type Service } from "@/data/services";
import { serviceArt } from "./service-art";
import { Statement } from "./Statement";

function ServiceCard({ service }: { service: Service }) {
  const Art = serviceArt[service.art];

  return (
    <article className="group relative flex h-full flex-col gap-2.5 rounded-card border border-line bg-white p-2.5 pb-2.5 transition-[translate,box-shadow] duration-500 ease-brand hover:shadow-lift motion-safe:hover:-translate-y-1.5">
      <div className="isolate aspect-[4/3] overflow-hidden rounded-image">
        <div className="size-full transition-[scale] duration-[1200ms] ease-brand motion-safe:group-hover:scale-[1.06]">
          <Art />
        </div>
      </div>

      <h3 className="px-3 pt-1.5 text-[1.375rem]">{service.title}</h3>
      <p className="px-3 text-[0.9375rem] leading-6 text-mute">{service.description}</p>

      <ul aria-label="Technologies" className="flex flex-wrap gap-1.5 px-3 pt-1">
        {service.tags.map((tag) => (
          <li key={tag} className="rounded-chip border border-line bg-panel px-2.5 py-[0.3125rem] text-xs font-medium">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mx-3 mt-auto flex items-center justify-between gap-3 border-t border-line pt-2">
        <span className="text-[0.8125rem] text-mute">{service.note}</span>
        {/* the arrow link stretches over the whole card */}
        <Link
          href="/contact"
          aria-label={`Ask about ${service.title}`}
          className="grid size-7 shrink-0 place-items-center rounded-full border border-line-2 transition-colors duration-300 after:absolute after:inset-0 after:rounded-card group-hover:border-ink group-hover:bg-ink group-hover:text-white"
        >
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-500 ease-brand motion-safe:group-hover:-rotate-45" />
        </Link>
      </div>
    </article>
  );
}

/** The big sentence and the four service cards, on an off-white band. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="overflow-x-clip bg-paper">
      <Statement />
      <div className="wrap pb-section">
        <ul className="grid gap-4 phone:grid-cols-2 desk:grid-cols-4">
          {services.map((service, index) => (
            <li key={service.title}>
              <Reveal index={index} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
