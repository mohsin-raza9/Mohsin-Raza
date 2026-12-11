import type { ContactInput } from "./schema";

export interface OutgoingMail {
  subject: string;
  html: string;
  text: string;
  /** The visitor's address, so "Reply" in the inbox answers them. */
  replyTo: string;
}

const TIME_ZONE = "Asia/Karachi";

/** Everything a visitor typed goes through this before it touches the HTML. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(date: Date) {
  const readable = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: TIME_ZONE,
  }).format(date);
  return `${readable} (${TIME_ZONE}) · ${date.toISOString()}`;
}

/** The subject only ever contains a value from the fixed list of enquiry types. */
export function buildSubject(service: ContactInput["service"]) {
  return `New Portfolio Enquiry — ${service}`;
}

export function buildMail(input: ContactInput, submittedAt: Date): OutgoingMail {
  const rows: [label: string, value: string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Looking for", input.service],
    ["Budget", input.budget ?? "Not provided"],
    ["Timeline", input.timeline ?? "Not provided"],
    ["Submitted", formatDate(submittedAt)],
  ];

  const rowHtml = rows
    .map(([label, value]) => {
      const safe = escapeHtml(value);
      const cell = label === "Email" ? `<a href="mailto:${safe}" style="color:#2f6bff">${safe}</a>` : safe;
      return `<tr><td style="padding:8px 16px 8px 0;color:#6e6d6a;font-size:14px;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:8px 0;font-size:15px;color:#0b0b0b">${cell}</td></tr>`;
    })
    .join("");

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;background:#f5f5f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">
  <div style="max-width:620px;margin:0 auto;padding:24px 16px">
    <div style="background:#ffffff;border:1px solid #e6e5e2;border-radius:16px;padding:28px">
      <p style="margin:0 0 4px;font-size:13px;color:#16a34a;font-weight:600">New enquiry from your portfolio</p>
      <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;color:#0b0b0b">${escapeHtml(input.service)} — ${escapeHtml(input.name)}</h1>
      <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">${rowHtml}</table>
      <p style="margin:24px 0 8px;font-size:14px;color:#6e6d6a">Project details</p>
      <div style="white-space:pre-wrap;word-break:break-word;background:#f5f5f3;border-radius:12px;padding:16px;font-size:15px;line-height:1.6;color:#0b0b0b">${escapeHtml(input.message)}</div>
      <p style="margin:24px 0 0;font-size:13px;color:#878682">Press Reply to answer ${escapeHtml(input.name)} directly.</p>
    </div>
  </div>
</body>
</html>`;

  const text = [
    "New enquiry from your portfolio",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Project details:",
    input.message,
    "",
    `Press Reply to answer ${input.name} directly.`,
  ].join("\n");

  return { subject: buildSubject(input.service), html, text, replyTo: input.email };
}
