/** Shared media helpers — keep remote image URLs valid for next/image */

export const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=85";

/** Thematic service images used when DB/admin leaves image empty or broken */
export const SERVICE_FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=85", // education
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85", // migration docs
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85", // work
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85", // tourist / flight
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=85", // consulting
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85", // handshake
] as const;

export function isUsableImageUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return true;
  try {
    const url = new URL(trimmed);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function resolveMediaUrl(
  value: unknown,
  fallback: string = DEFAULT_FALLBACK_IMAGE
): string {
  return isUsableImageUrl(value) ? value.trim() : fallback;
}

export function serviceImageForIndex(index: number, value?: unknown): string {
  const fallback =
    SERVICE_FALLBACK_IMAGES[index % SERVICE_FALLBACK_IMAGES.length] ??
    DEFAULT_FALLBACK_IMAGE;
  return resolveMediaUrl(value, fallback);
}
