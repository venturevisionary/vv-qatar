"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  duration,
  easeSoft,
  fadeUp,
  scaleIn,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

type RevealVariant = "up" | "left" | "right" | "scale" | "blur";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  eager?: boolean;
  variant?: RevealVariant;
};

const offsets: Record<
  RevealVariant,
  { y: number; x: number; scale: number; filter: string }
> = {
  up: { y: 32, x: 0, scale: 1, filter: "blur(0px)" },
  left: { y: 0, x: -40, scale: 1, filter: "blur(0px)" },
  right: { y: 0, x: 40, scale: 1, filter: "blur(0px)" },
  scale: { y: 18, x: 0, scale: 0.92, filter: "blur(0px)" },
  blur: { y: 20, x: 0, scale: 1, filter: "blur(12px)" },
};

export function Reveal({
  children,
  delay = 0,
  className,
  eager = false,
  variant = "up",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const from = offsets[variant];

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: from.y,
        x: from.x,
        scale: from.scale,
        filter: from.filter,
      }}
      animate={
        eager
          ? { opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" }
          : undefined
      }
      whileInView={
        eager
          ? undefined
          : { opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" }
      }
      viewport={eager ? undefined : viewportOnce}
      transition={{
        duration: duration.base,
        delay,
        ease: easeSoft,
      }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  eager?: boolean;
  fast?: boolean;
};

/** Parent for staggered children — wrap with StaggerItem inside */
export function Stagger({
  children,
  className,
  eager = false,
  fast = false,
}: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        ...staggerContainer,
        show: {
          transition: {
            staggerChildren: fast ? 0.055 : 0.09,
            delayChildren: eager ? 0.08 : 0.04,
          },
        },
      }}
      initial="hidden"
      animate={eager ? "show" : undefined}
      whileInView={eager ? undefined : "show"}
      viewport={eager ? undefined : viewportOnce}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  variant?: "up" | "scale";
};

export function StaggerItem({
  children,
  className,
  variant = "up",
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variant === "scale" ? scaleIn : fadeUp}
    >
      {children}
    </motion.div>
  );
}

type HoverLiftProps = {
  children: ReactNode;
  className?: string;
  /** Lift amount in px */
  lift?: number;
};

/** Soft lift + scale on hover/tap for cards and CTAs */
export function HoverLift({
  children,
  className,
  lift = 6,
}: HoverLiftProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      whileHover={{ y: -lift, transition: { duration: 0.28, ease: easeSoft } }}
      whileTap={{ scale: 0.985, transition: { duration: 0.15 } }}
    >
      {children}
    </motion.div>
  );
}

type FloatOrbProps = {
  className?: string;
  durationSec?: number;
};

/** Ambient floating glow for section backgrounds */
export function FloatOrb({ className, durationSec = 8 }: FloatOrbProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className} aria-hidden />;
  }

  return (
    <motion.div
      aria-hidden
      className={className}
      animate={{
        opacity: [0.28, 0.55, 0.28],
        scale: [1, 1.12, 1],
        x: [0, 12, 0],
        y: [0, -10, 0],
      }}
      transition={{
        duration: durationSec,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
