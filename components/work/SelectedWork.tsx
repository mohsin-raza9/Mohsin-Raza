import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitText } from "@/components/motion/SplitText";
import { projects } from "@/data/projects";
import { WorkGrid } from "./WorkGrid";

export function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work" className="overflow-x-clip bg-sage py-section">
      <div className="wrap">
        <header className="mb-12 grid items-end gap-5 nav:grid-cols-[1fr_24rem] nav:gap-12">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <SplitText text="Live products," faint="real solutions." className="mt-5 max-w-[10em] text-h2 font-semibold" />
          </div>
          <p className="text-lead text-mute nav:pb-2">
            A selection of digital experiences, websites and applications built with purpose.
          </p>
        </header>

        <WorkGrid />

        <div className="mt-12 flex justify-center">
          <Button href="/work" variant="line" arrow>
            See all {projects.length} projects
          </Button>
        </div>
      </div>
    </section>
  );
}
