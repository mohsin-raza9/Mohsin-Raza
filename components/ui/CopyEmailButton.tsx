"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import { cn } from "@/lib/cn";

type State = "idle" | "copied" | "failed";

const content = {
  idle: { icon: Copy, text: "Copy email" },
  copied: { icon: Check, text: "Copied" },
  failed: { icon: X, text: "Copy failed" },
};

export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = setTimeout(() => setState("idle"), 2200);
  }

  const { icon: Icon, text } = content[state];

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex min-h-11 min-w-36 items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-ink px-4 text-sm font-semibold text-ink transition-colors",
        state === "copied" ? "bg-mint" : "bg-white hover:bg-marigold",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          className="inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
        >
          <Icon aria-hidden className="size-4" />
          {text}
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Select the address and copy it" : ""}
      </span>
    </button>
  );
}
