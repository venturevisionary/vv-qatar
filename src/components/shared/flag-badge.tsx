"use client";

import { SafeImage } from "@/components/shared/safe-image";

type FlagBadgeProps = {
  src: string;
  alt: string;
  /** Visual size — width drives height at ~3:2. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClass = {
  sm: "h-7 w-10",
  md: "h-9 w-[3.25rem]",
  lg: "h-11 w-16",
} as const;

/** Rectangular flag — circular crops hide most national flags. */
export function FlagBadge({
  src,
  alt,
  size = "md",
  className = "",
}: FlagBadgeProps) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-[0.35rem] border border-white/35 bg-[#0a2430] shadow-[0_6px_16px_rgba(0,0,0,0.35)] ring-1 ring-black/20 ${sizeClass[size]} ${className}`}
    >
      <SafeImage
        src={src}
        alt={alt}
        fill
        sizes={size === "lg" ? "64px" : size === "md" ? "52px" : "40px"}
        className="object-cover"
      />
    </span>
  );
}
