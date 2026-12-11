"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

interface RiseProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/** Fades content up as the page loads. For things above the fold. */
export function Rise({ children, className, delay = 0 }: RiseProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
