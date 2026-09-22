"use client";

import { useState } from "react";

type FlagBadgeProps = {
  src: string;
  alt: string;
  /** Visual size — width drives height at ~3:2. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClass = {
  sm: "h-6 w-9",
  md: "h-8 w-12",
  lg: "h-10 w-[3.75rem]",
} as const;

/**
 * Rectangular national flag badge.
 * Uses a plain <img> (not next/image) so flags always paint inside
 * hover mega-menus / portals — Next image fill often left blank tiles.
 */
export function FlagBadge({
  src,
  alt,
  size = "md",
  className = "",
}: FlagBadgeProps) {
  const [failed, setFailed] = useState(false);
  const trimmed = src?.trim() ?? "";
  const fallback = "https://flagcdn.com/w80/un.png";
  const current = trimmed && !failed ? trimmed : fallback;

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[0.3rem] border border-white/55 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.45)] ring-1 ring-black/20 ${sizeClass[size]} ${className}`}
      title={alt || undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={current}
        alt={alt}
        width={80}
        height={53}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
        onError={() => {
          if (current !== fallback) setFailed(true);
        }}
      />
    </span>
  );
}
