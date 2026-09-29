/** Bylines an admin can pick when publishing a blog post. */
export const BLOG_PUBLISHERS = [
  "Admin",
  "Manager",
  "Visa Consultant",
  "Business Consultant",
  "Editorial Team",
] as const;

export const DEFAULT_BLOG_PUBLISHER = "Admin";

export function normalizeBlogPublisher(value: unknown) {
  const match = BLOG_PUBLISHERS.find(
    (option) => option.toLowerCase() === String(value ?? "").trim().toLowerCase()
  );
  return match ?? DEFAULT_BLOG_PUBLISHER;
}
