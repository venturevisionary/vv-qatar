"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

import { isWikimediaImage } from "@/lib/country-images";
import { DEFAULT_FALLBACK_IMAGE, resolveMediaUrl } from "@/lib/media";

type SafeImageProps = Omit<ImageProps, "src" | "alt" | "onError"> & {
  src: string | null | undefined;
  alt: string;
  fallbackSrc?: string;
};

/**
 * Next/Image wrapper that never leaves a blank hole when a remote URL fails
 * or is empty (common with CMS/admin uploads and GSAP lazy-load edge cases).
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_IMAGE,
  className,
  unoptimized,
  ...rest
}: SafeImageProps) {
  const resolved = resolveMediaUrl(src, fallbackSrc);
  const [failedFor, setFailedFor] = useState<string | null>(null);
  const current = failedFor === resolved ? fallbackSrc : resolved;

  const useUnoptimized =
    unoptimized ??
    (isWikimediaImage(current) ||
      failedFor === resolved ||
      current.startsWith("/"));

  return (
    <Image
      {...rest}
      src={current}
      alt={alt}
      className={className}
      unoptimized={useUnoptimized}
      onError={() => {
        if (current !== fallbackSrc) {
          setFailedFor(resolved);
        }
      }}
    />
  );
}
