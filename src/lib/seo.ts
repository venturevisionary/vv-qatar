import type { Metadata } from "next";

/** Relative path → absolute via root `metadataBase` (https://www.vvqatar.com). */
export function canonicalPath(path: string) {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function withCanonical(path: string, metadata: Metadata = {}): Metadata {
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: canonicalPath(path),
    },
  };
}
