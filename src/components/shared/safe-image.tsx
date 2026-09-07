"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";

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
  const [current, setCurrent] = useState(resolved);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrent(resolveMediaUrl(src, fallbackSrc));
    setFailed(false);
  }, [src, fallbackSrc]);

  const useUnoptimized =
    unoptimized ?? (isWikimediaImage(current) || failed || current.startsWith("/"));

  return (
    <Image
      {...rest}
      src={current}
      alt={alt}
      className={className}
      unoptimized={useUnoptimized}
      onError={() => {
        if (current !== fallbackSrc) {
          setFailed(true);
          setCurrent(fallbackSrc);
        }
      }}
    />
  );
}
