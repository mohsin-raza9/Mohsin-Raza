"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Position in a group, used to stagger neighbours. */
  index?: number;
}

/** Fades content up once as it enters the screen. */
export function Reveal({ children, className, index = 0 }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 46 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, delay: index * 0.09, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
