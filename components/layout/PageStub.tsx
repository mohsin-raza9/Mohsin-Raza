import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";

interface PageStubProps {
  title: string;
  note: string;
}

/** Holding page for routes that are built in a later phase. */
export function PageStub({ title, note }: PageStubProps) {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-center justify-center gap-5 py-section text-center">
      <SplitText as="h1" text={title} className="text-h2" />
      <Rise delay={0.2} className="flex flex-col items-center gap-6">
        <p className="max-w-[40ch] text-lead text-mute">{note}</p>
        <Button href="/" variant="line">
          Back to home
        </Button>
      </Rise>
    </section>
  );
}
