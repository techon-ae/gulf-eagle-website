import "server-only";

/**
 * Sends email through Resend's HTTP API (POST https://api.resend.com/emails).
 * Configure RESEND_API_KEY, MAIL_FROM (a verified sender) and MAIL_TO in .env.
 * Returns false when mail is not configured, so callers can still save to the DB.
 */
export async function sendMail(opts: {
  subject: string;
  html: string;
  replyTo?: string;
  to?: string;
  attachments?: { filename: string; content: string /* base64 */ }[];
}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = opts.to ?? process.env.MAIL_TO;
  if (!key || !from || !to) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: opts.subject,
      html: opts.html,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      ...(opts.attachments ? { attachments: opts.attachments } : {}),
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return false;
  }
  return true;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
