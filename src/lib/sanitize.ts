import "server-only";
import sanitizeHtml from "sanitize-html";

/** Allow-list for rich text written in the admin editor. Scripts, styles and event handlers are stripped. */
export function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "br", "h2", "h3", "strong", "em", "u", "s", "ul", "ol", "li", "a", "blockquote"],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
    },
  }).trim();
}

export const isEmptyHtml = (html: string) => sanitizeHtml(html, { allowedTags: [] }).trim().length === 0;
