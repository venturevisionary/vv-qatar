"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import { siteConfig } from "@/data/site";

const DEFAULT_MESSAGE =
  "Hello, I want to book a free visa consultation with Venture Visionary.";

type FloatingWhatsAppButtonProps = {
  whatsappNumber?: string;
  message?: string;
};

export function FloatingWhatsAppButton({
  whatsappNumber = siteConfig.whatsappNumber,
  message = DEFAULT_MESSAGE,
}: FloatingWhatsAppButtonProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="pointer-events-none fixed bottom-[calc(6.35rem+env(safe-area-inset-bottom))] right-3 z-[55] sm:bottom-8 sm:right-6 md:bottom-8 md:right-6">
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="pointer-events-auto group relative flex items-center justify-end"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      >
        {!shouldReduceMotion && (
          <span
            aria-hidden
            className="absolute right-0 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-[#25D366]/40 sm:h-14 sm:w-14"
            style={{
              animation: "wa-pulse 2.4s ease-out infinite",
            }}
          />
        )}

        <span className="pointer-events-none mr-3 hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-[#073646] text-sm font-semibold text-white opacity-0 shadow-[0_10px_28px_rgba(7,54,70,0.28)] transition-all duration-300 group-hover:max-w-[11rem] group-hover:px-4 group-hover:py-2.5 group-hover:opacity-100 md:block">
          Chat on WhatsApp
        </span>

        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.4)] ring-2 ring-white/35 transition group-hover:bg-[#1ebe57] sm:h-14 sm:w-14">
          <MessageCircle className="h-5 w-5 fill-white stroke-white sm:h-7 sm:w-7" />
        </span>
      </motion.a>
    </div>
  );
}
