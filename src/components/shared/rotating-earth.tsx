"use client";

import { motion, useReducedMotion } from "framer-motion";

export function RotatingEarth() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_45%_40%,#0b6675_0%,#073646_48%,#031b24_100%)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35 [background-image:radial-gradient(circle,rgba(255,255,255,0.75)_1px,transparent_1px)] [background-size:34px_34px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(3,27,36,0.75)_100%)]"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.72, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 h-[148px] w-[148px] -translate-x-1/2 -translate-y-1/2 sm:h-80 sm:w-80 lg:h-[390px] lg:w-[390px]"
      >
        <div className="rotating-earth-sphere absolute inset-0 rounded-full" />

        <motion.div
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 rounded-full border border-[#d4af37]/30 sm:-inset-7"
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5dfa1] shadow-[0_0_20px_rgba(212,175,55,0.95)] sm:h-2.5 sm:w-2.5" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-8 rotate-[58deg] rounded-[50%] border border-[#8edce5]/20 sm:-inset-12"
        >
          <span className="absolute right-[12%] top-[8%] h-1.5 w-1.5 rounded-full bg-[#8edce5] shadow-[0_0_16px_rgba(142,220,229,0.9)] sm:h-2 sm:w-2" />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { x: ["-180%", "190%"] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut",
        }}
        className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/8 to-transparent blur-2xl"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#031b24]/70 to-transparent"
      />
    </div>
  );
}
