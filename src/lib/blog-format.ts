/** Shared blog date formatting — calendar date, never relative "3m" style. */
export function formatBlogPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Normalize legacy "6 min" / "3 min" strings to "X min read". */
export function formatBlogReadTime(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "1 min read";
  if (/min read/i.test(trimmed)) return trimmed;
  const match = trimmed.match(/(\d+)\s*m(?:in(?:ute)?s?)?/i);
  if (match) return `${match[1]} min read`;
  return trimmed;
}
