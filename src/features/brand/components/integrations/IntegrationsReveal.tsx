"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type IntegrationsRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Fades and lifts content in when it scrolls into view. */
export function IntegrationsReveal({
  children,
  className,
  delay = 0,
}: IntegrationsRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
