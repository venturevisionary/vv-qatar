"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type HomeHeroBackgroundProps = {
  image: string;
  alt: string;
};

export function HomeHeroBackground({
  image,
  alt,
}: HomeHeroBackgroundProps) {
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
            src={image}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_62%]"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,27,36,0.92)_0%,rgba(7,54,70,0.55)_42%,rgba(3,27,36,0.22)_72%,rgba(3,27,36,0.55)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,27,36,0.55)_0%,rgba(3,27,36,0.12)_42%,rgba(3,27,36,0.72)_100%)]" />
      <div className="absolute inset-y-0 left-0 w-[min(28vw,220px)] bg-gradient-to-r from-[#031b24] via-[#031b24]/55 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-[min(22vw,160px)] bg-gradient-to-l from-[#031b24]/75 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(212,175,55,0.18),transparent_28%)]" />
    </div>
  );
}
