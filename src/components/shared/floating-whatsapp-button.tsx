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
    <div className="pointer-events-none fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] left-4 z-[60] sm:bottom-8 sm:left-6 md:bottom-8 md:left-6">
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="pointer-events-auto group relative flex items-center"
        initial={shouldReduceMotion ? false : { opacity: 0, x: -24, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      >
        {!shouldReduceMotion && (
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#25D366]/45 sm:h-16 sm:w-16"
            style={{
              animation: "wa-pulse 2.4s ease-out infinite",
            }}
          />
        )}

        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_rgba(37,211,102,0.45)] ring-2 ring-white/30 transition group-hover:bg-[#1ebe57] sm:h-16 sm:w-16">
          <MessageCircle className="h-7 w-7 fill-white stroke-white sm:h-8 sm:w-8" />
        </span>

        <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-[#073646] text-sm font-semibold text-white opacity-0 shadow-[0_10px_28px_rgba(7,54,70,0.28)] transition-all duration-300 group-hover:ml-3 group-hover:max-w-[11rem] group-hover:px-4 group-hover:py-2.5 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
