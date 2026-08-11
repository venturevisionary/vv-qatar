/** Strip HTML tags for excerpts / cards. */
export function stripHtml(input: string) {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

export function excerptFromHtml(input: string, max = 140) {
  const text = stripHtml(input);
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}…`;
}
