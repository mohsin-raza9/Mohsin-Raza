import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Phase 1 holds the header and design foundation only. The hero arrives in Phase 2. */
export default function HomePage() {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-center justify-center gap-5 py-section text-center">
      <Eyebrow>Phase 1 preview</Eyebrow>
      <p className="max-w-[56ch] text-lead text-balance text-mute">The header and design foundation are in place. The hero comes next.</p>
      <Button href="/style-guide" variant="line">
        Open the style guide
      </Button>
    </section>
  );
}
