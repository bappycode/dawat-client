"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

// Fades a section up the first time it is scrolled into view.
// People who asked their device for less motion get the fade without the movement.
export const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => (
  <MotionConfig reducedMotion="user">
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  </MotionConfig>
);
