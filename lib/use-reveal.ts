"use client";

import { useEffect, useRef } from "react";

/* one observer per threshold, shared by everything that reveals */
const observers = new Map<number, IntersectionObserver>();

function observerFor(amount: number) {
  let observer = observers.get(amount);
  if (!observer) {
    observer = new IntersectionObserver(
      (entries, self) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          self.unobserve(entry.target);
        }
      },
      { threshold: amount },
    );
    observers.set(amount, observer);
  }
  return observer;
}

/**
 * Marks the element with `data-in` the first time `amount` of it is on screen.
 * The movement itself is plain CSS, so it stays smooth while scripts are busy.
 */
export function useReveal<T extends Element>(amount = 0.15) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = observerFor(amount);
    observer.observe(node);
    return () => observer.unobserve(node);
  }, [amount]);

  return ref;
}
