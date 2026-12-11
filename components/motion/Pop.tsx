"use client";

import { motion } from "framer-motion";

/** Springs a small item into place as it enters the screen, one after another. */
export function Pop({ index, children, className }: { index: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 34, scale: 0.55 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 240, damping: 17, delay: 0.05 + index * 0.055 }}
    >
      {children}
    </motion.div>
  );
}
