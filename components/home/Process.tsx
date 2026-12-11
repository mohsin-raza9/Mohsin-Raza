"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/cn";

/** Five numbered steps that climb like stairs. A line fills as you scroll. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 70%"] });
  const filled = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0, 1]);

  return (
    <section className="container-page py-24">
      <Reveal>
        <h2 className="h-section">How we work together</h2>
        <p className="mt-4 max-w-xl text-lg text-muted">Five steps, and you can see where the work is at each one.</p>
      </Reveal>

      <div ref={ref} className="mt-12">
        <div aria-hidden className="mb-8 h-3 overflow-hidden rounded-full border-2 border-ink bg-white">
          <motion.div style={{ scaleX: filled }} className="size-full origin-left bg-cobalt" />
        </div>

        <ol className="grid gap-6 lg:grid-cols-5 lg:items-end lg:gap-5">
          {processSteps.map((step, index) => {
            const last = index === processSteps.length - 1;
            return (
              <li key={step.title} style={{ "--i": index } as CSSProperties}>
                <Reveal delay={index * 0.07}>
                  <div
                    className={cn(
                      "slab flex flex-col justify-between gap-6 p-5 lg:min-h-[calc(15rem+var(--i)*2.75rem)]",
                      last ? "bg-marigold" : "bg-white",
                    )}
                  >
                    <span className="font-display text-5xl font-extrabold text-cobalt-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className={cn("mt-2 text-sm leading-relaxed", last ? "text-ink" : "text-muted")}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
