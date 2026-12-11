"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { toolGroups, toolkit, type ToolGroup } from "@/data/content";
import { cn } from "@/lib/cn";

const groupColor: Record<ToolGroup, string> = {
  Languages: "bg-cobalt",
  Web: "bg-coral",
  "Data and ML": "bg-marigold",
  Workflow: "bg-mint",
};

type Filter = ToolGroup | "All";

export function Toolkit() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? toolkit : toolkit.filter((tool) => tool.group === filter);

  return (
    <section className="border-y-2 border-ink bg-white py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="h-section">Toolkit</h2>
          <p className="mt-4 max-w-sm text-lg text-muted">Picked per project. Filter by the part you care about.</p>
          <div role="group" aria-label="Filter tools" className="mt-8 flex flex-wrap gap-2.5 lg:flex-col lg:items-start">
            {(["All", ...toolGroups] as Filter[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                className={cn(
                  "min-h-11 rounded-full border-2 border-ink px-5 text-sm font-semibold transition-colors",
                  filter === option ? "bg-ink text-white" : "bg-white hover:bg-paper",
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="flex flex-wrap content-start gap-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((tool) => (
              <motion.li
                layout
                key={tool.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.22 }}
              >
                <span className="flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-paper px-5 py-3.5 font-display text-lg font-bold shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:-translate-y-1">
                  <span aria-hidden className={cn("size-3 rounded-[3px] ring-1 ring-ink", groupColor[tool.group])} />
                  {tool.name}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
