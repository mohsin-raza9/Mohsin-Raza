"use client";

import { useReducedMotion } from "framer-motion";
import { FinalCta } from "@/components/home/FinalCta";

/** The closing panel. Its button takes the visitor back up to the form instead of to another page. */
export function ContactCta() {
  const still = useReducedMotion();

  const toForm = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const form = document.getElementById("contact-form");
    if (!form) return;
    event.preventDefault();
    form.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    // wait for the scroll to settle, then put the cursor in the first field without scrolling again
    window.setTimeout(
      () => form.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true }),
      still ? 0 : 700,
    );
  };

  return (
    <FinalCta
      tag="Ready when you are"
      heading="Let’s build something meaningful."
      description="Have an idea? Tell me about it and let’s explore what’s possible."
      button={{ label: "Start Your Project", href: "#contact-form", onClick: toForm }}
    />
  );
}
