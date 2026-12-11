import { Button } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { site } from "@/data/site";
import { FloatingTags } from "./FloatingTags";
import { HeroScene } from "./HeroScene";

export function Hero() {
  return (
    <section className="iso-grid overflow-hidden bg-cobalt text-white">
      <div className="container-page grid items-center gap-14 pb-20 pt-32 lg:min-h-[46rem] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-36">
        <div>
          {site.available && (
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
              <span aria-hidden className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping-soft rounded-full bg-[#16b978]" />
                <span className="relative size-2.5 rounded-full bg-[#16b978]" />
              </span>
              {site.availabilityText}
            </p>
          )}

          <h1 className="mt-7 text-[clamp(2.9rem,6.4vw,5.25rem)] font-[780] leading-[0.96]">{site.headline}</h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/90">{site.intro}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact#book" arrow>
              Start a project
            </Button>
            <Button href="/projects" variant="light">
              See projects
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] py-8">
          <TiltCard max={6}>
            <HeroScene />
          </TiltCard>
          <FloatingTags />
        </div>
      </div>
    </section>
  );
}
