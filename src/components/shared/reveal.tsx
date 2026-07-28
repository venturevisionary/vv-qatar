"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Use for above-the-fold content so it animates on mount, not only on scroll. */
  eager?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  className,
  eager = false,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={eager ? { opacity: 1, y: 0 } : undefined}
      whileInView={eager ? undefined : { opacity: 1, y: 0 }}
      viewport={eager ? undefined : { once: true, amount: 0.05, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
