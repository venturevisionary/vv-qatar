"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const HOME_HERO_IMAGE =
  "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=88";

export function HomeHeroBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute -inset-6"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1.05, 1.1, 1.05],
                  x: ["0%", "-1.5%", "0%"],
                  y: ["0%", "-0.8%", "0%"],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={HOME_HERO_IMAGE}
            alt="Golden desert dunes representing premium travel from Qatar"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_62%]"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,27,36,0.88)_0%,rgba(7,54,70,0.6)_48%,rgba(3,27,36,0.3)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,27,36,0.36)_0%,rgba(3,27,36,0.08)_52%,rgba(3,27,36,0.64)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(212,175,55,0.2),transparent_28%)]" />
    </div>
  );
}
