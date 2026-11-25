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

/** Admin HTML or plain-text briefings both render as HTML. */
export function articleBodyToHtml(content: string) {
  const trimmed = content.trim();
  if (!trimmed) return "";
  let html = /<[a-z][\s\S]*>/i.test(trimmed)
    ? trimmed
    : trimmed
        .split(/\n{2,}/)
        .map((block) => `<p>${block.replace(/\n/g, "<br />")}</p>`)
        .join("");

  html = html
    .replace(/\s*—\s*/g, ", ")
    .replace(/<h1(\s[^>]*)?>/gi, (_, attrs: string | undefined) => `<h2${attrs ?? ""}>`)
    .replace(/<\/h1>/gi, "</h2>");

  html = html.replace(
    /<a\s([^>]*href=["'](https?:\/\/[^"']+)["'][^>]*)>/gi,
    (full, attrs: string) => {
      if (/\btarget=/i.test(attrs)) return full;
      return `<a ${attrs} target="_blank" rel="noopener noreferrer">`;
    }
  );

  return html.replace(
    /<table\b[\s\S]*?<\/table>/gi,
    (table) => `<div class="blog-table-wrap">${table}</div>`
  );
}
