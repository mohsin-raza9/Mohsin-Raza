import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildMail, escapeHtml } from "./email";
import { createDuplicateGuard, createRateLimiter, fingerprintOf } from "./guards";
import { handleContact, HONEYPOT_FIELD, SUCCESS_MESSAGE, type ContactDeps } from "./handler";
import type { Mailer } from "./mailer";
import { isAllowedOrigin } from "./request";
import { contactSchema, fieldErrorsOf } from "./schema";
import { validateContact } from "./validate";
import { limits } from "@/data/contact";

const valid = {
  name: "Sara Khan",
  email: "Sara@Example.com ",
  service: "Web Application",
  budget: "$1,500 – $5,000",
  timeline: "Within 1–3 months",
  message: "I need a dashboard for my small clinic with patient reminders.",
  [HONEYPOT_FIELD]: "",
};

function setup(overrides: Partial<ContactDeps> = {}) {
  const sent: { subject: string; html: string; text: string; replyTo: string; key: string }[] = [];
  const mailer: Mailer = {
    async send(mail, key) {
      sent.push({ ...mail, key });
    },
  };
  let clock = 1_700_000_000_000;
  const deps: ContactDeps = {
    mailer,
    limiter: createRateLimiter(),
    duplicates: createDuplicateGuard(),
    now: () => clock,
    ...overrides,
  };
  return { sent, deps, advance: (ms: number) => (clock += ms) };
}

describe("schema", () => {
  it("accepts a full enquiry and cleans it", () => {
    const parsed = contactSchema.parse(valid);
    assert.equal(parsed.email, "sara@example.com");
    assert.equal(parsed.service, "Web Application");
  });

  it("treats empty optional fields as not answered", () => {
    const parsed = contactSchema.parse({ ...valid, budget: "", timeline: "" });
    assert.equal(parsed.budget, undefined);
    assert.equal(parsed.timeline, undefined);
  });

  it("rejects missing fields, a bad email, a bad choice and short or long text", () => {
    assert.equal(contactSchema.safeParse({}).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, service: "Hacking" }).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, budget: "a million" }).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, message: "too short" }).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, message: "x".repeat(4001) }).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, name: "A" }).success, false);
    assert.equal(contactSchema.safeParse({ ...valid, name: "A".repeat(81) }).success, false);
  });

  it("keeps the name on one line", () => {
    const parsed = contactSchema.parse({ ...valid, name: "Sara\r\nBcc: spam@example.com" });
    assert.ok(!/[\r\n]/.test(parsed.name));
  });

  it("refuses an email address with a line break in it", () => {
    assert.equal(contactSchema.safeParse({ ...valid, email: "a@example.com\r\nBcc: b@example.com" }).success, false);
  });
});

describe("email", () => {
  it("escapes everything a visitor typed", () => {
    const input = contactSchema.parse({
      ...valid,
      name: `<script>alert("x")</script>`,
      message: `Hello <img src=x onerror=alert(1)> & "quotes" 'single'`,
    });
    const mail = buildMail(input, new Date("2026-12-12T10:00:00Z"));
    assert.ok(!mail.html.includes("<script>"));
    assert.ok(!mail.html.includes("<img"));
    assert.ok(mail.html.includes("&lt;script&gt;"));
    assert.ok(mail.html.includes("&lt;img src=x onerror=alert(1)&gt; &amp; &quot;quotes&quot; &#39;single&#39;"));
  });

  it("has the subject, reply-to, all fields and the date", () => {
    const mail = buildMail(contactSchema.parse(valid), new Date("2026-12-12T10:00:00Z"));
    assert.equal(mail.subject, "New Portfolio Enquiry — Web Application");
    assert.equal(mail.replyTo, "sara@example.com");
    for (const part of ["Sara Khan", "sara@example.com", "Web Application", "$1,500 – $5,000", "Within 1–3 months", "dashboard", "2026-12-12T10:00:00.000Z"]) {
      assert.ok(mail.html.includes(part), `html has ${part}`);
      assert.ok(mail.text.includes(part), `text has ${part}`);
    }
  });

  it("says when optional fields are empty", () => {
    const mail = buildMail(contactSchema.parse({ ...valid, budget: "", timeline: "" }), new Date());
    assert.ok(mail.text.includes("Budget: Not provided"));
    assert.ok(mail.text.includes("Timeline: Not provided"));
  });

  it("escapes the five special characters", () => {
    assert.equal(escapeHtml(`<>&"'`), "&lt;&gt;&amp;&quot;&#39;");
  });
});

describe("handleContact", () => {
  it("sends one email and reports success only afterwards", async () => {
    const { deps, sent } = setup();
    const result = await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true, message: SUCCESS_MESSAGE });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].replyTo, "sara@example.com");
  });

  it("returns field errors and sends nothing for invalid data", async () => {
    const { deps, sent } = setup();
    const result = await handleContact({ ip: "1.1.1.1", body: { ...valid, email: "nope", message: "" } }, deps);
    assert.equal(result.status, 422);
    assert.ok(!result.body.ok && result.body.code === "invalid");
    assert.ok(!result.body.ok && result.body.fieldErrors?.email);
    assert.ok(!result.body.ok && result.body.fieldErrors?.message);
    assert.equal(sent.length, 0);
  });

  it("rejects a body that is not an object", async () => {
    const { deps } = setup();
    for (const body of [null, "text", 12, []]) {
      const result = await handleContact({ ip: "1.1.1.1", body }, deps);
      assert.equal(result.status, 400);
    }
  });

  it("quietly drops a bot that fills the hidden field", async () => {
    const { deps, sent } = setup();
    const result = await handleContact({ ip: "1.1.1.1", body: { ...valid, [HONEYPOT_FIELD]: "https://spam.example" } }, deps);
    assert.equal(result.status, 200);
    assert.equal(sent.length, 0);
  });

  it("does not report success when email is not configured", async () => {
    const { deps } = setup({ mailer: null });
    const result = await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    assert.equal(result.status, 503);
    assert.ok(!result.body.ok && result.body.code === "not_configured");
  });

  it("does not report success when delivery fails, and allows a retry", async () => {
    let fail = true;
    const sent: string[] = [];
    const mailer: Mailer = {
      async send(mail) {
        if (fail) throw new Error("provider down");
        sent.push(mail.subject);
      },
    };
    const { deps } = setup({ mailer });
    const first = await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    assert.equal(first.status, 502);
    assert.ok(!first.body.ok && first.body.code === "delivery_failed");
    assert.equal(sent.length, 0);

    fail = false;
    const retry = await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    assert.equal(retry.status, 200);
    assert.equal(sent.length, 1);
  });

  it("blocks the same enquiry sent twice, even with different spacing", async () => {
    const { deps, sent } = setup();
    await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    const again = await handleContact(
      { ip: "2.2.2.2", body: { ...valid, email: "sara@example.com", message: `  ${valid.message.toUpperCase()}  ` } },
      deps,
    );
    assert.equal(again.status, 409);
    assert.ok(!again.body.ok && again.body.code === "duplicate");
    assert.equal(sent.length, 1);
  });

  it("blocks two identical requests that arrive at the same moment", async () => {
    let release!: () => void;
    const gate = new Promise<void>((resolve) => (release = resolve));
    let calls = 0;
    const mailer: Mailer = {
      async send() {
        calls += 1;
        await gate;
      },
    };
    const { deps } = setup({ mailer });
    const first = handleContact({ ip: "1.1.1.1", body: valid }, deps);
    const second = await handleContact({ ip: "1.1.1.2", body: valid }, deps);
    assert.equal(second.status, 409);
    release();
    assert.equal((await first).status, 200);
    assert.equal(calls, 1);
  });

  it("allows the same enquiry again once the duplicate window has passed", async () => {
    const { deps, sent, advance } = setup({ duplicates: createDuplicateGuard(60_000) });
    await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    advance(61_000);
    const again = await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    assert.equal(again.status, 200);
    assert.equal(sent.length, 2);
  });

  it("limits how often one visitor can send, then lets them back in", async () => {
    const { deps, advance } = setup({ limiter: createRateLimiter(3, 60_000) });
    for (let i = 0; i < 3; i += 1) {
      const ok = await handleContact({ ip: "9.9.9.9", body: { ...valid, message: `${valid.message} ${i}` } }, deps);
      assert.equal(ok.status, 200);
    }
    const blocked = await handleContact({ ip: "9.9.9.9", body: { ...valid, message: `${valid.message} 99` } }, deps);
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers?.["Retry-After"]) > 0);

    const other = await handleContact({ ip: "8.8.8.8", body: { ...valid, message: `${valid.message} other` } }, deps);
    assert.equal(other.status, 200);

    advance(61_000);
    const back = await handleContact({ ip: "9.9.9.9", body: { ...valid, message: `${valid.message} later` } }, deps);
    assert.equal(back.status, 200);
  });

  it("gives the provider the same key for the same enquiry within a minute, and a new one later", async () => {
    let fail = true;
    const keys: string[] = [];
    const mailer: Mailer = {
      async send(_mail, key) {
        keys.push(key);
        if (fail) throw new Error("provider down");
      },
    };
    const { deps, advance } = setup({ mailer });
    await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    advance(1_000);
    await handleContact({ ip: "1.1.1.1", body: valid }, deps);
    advance(120_000);
    fail = false;
    await handleContact({ ip: "1.1.1.1", body: valid }, deps);

    const fingerprint = fingerprintOf("sara@example.com", valid.message);
    assert.ok(keys.every((key) => key.startsWith(fingerprint)));
    assert.equal(keys[0], keys[1]);
    assert.notEqual(keys[1], keys[2]);
    assert.ok(keys[0].length <= 256);
  });
});

describe("isAllowedOrigin", () => {
  const headers = (init: Record<string, string>) => new Headers(init);

  it("accepts the page's own origin, and requests with no origin", () => {
    assert.equal(isAllowedOrigin(headers({ origin: "http://localhost:3111", host: "localhost:3111" }), "http://localhost:3000"), true);
    assert.equal(isAllowedOrigin(headers({ host: "localhost:3111" }), "http://localhost:3000"), true);
    assert.equal(isAllowedOrigin(headers({ origin: "https://site.example", host: "internal", "x-forwarded-host": "site.example" }), "http://localhost:3000"), true);
  });

  it("refuses another site and unreadable origins", () => {
    assert.equal(isAllowedOrigin(headers({ origin: "https://evil.example", host: "site.example" }), "https://site.example"), false);
    assert.equal(isAllowedOrigin(headers({ origin: "null", host: "site.example" }), "https://site.example"), false);
  });
});

describe("browser checks", () => {
  const values = { name: "Sara Khan", email: "sara@example.com", service: "SEO", budget: "", timeline: "", message: valid.message, referral_code: "" };

  it("accept what the server accepts", () => {
    assert.deepEqual(validateContact(values), {});
    assert.equal(contactSchema.safeParse(values).success, true);
  });

  it("flag the same mistakes the server flags", () => {
    const bad = [
      { ...values, name: "" },
      { ...values, email: "sara@" },
      { ...values, email: "sara@example" },
      { ...values, service: "" },
      { ...values, message: "short" },
      { ...values, message: "x".repeat(limits.messageMax + 1) },
    ];
    for (const sample of bad) {
      assert.ok(Object.keys(validateContact(sample)).length > 0, "browser check flags it");
      assert.equal(contactSchema.safeParse(sample).success, false, "server flags it");
    }
  });

  it("use the same wording as the server", () => {
    const server = contactSchema.safeParse({ ...values, email: "sara@", message: "" });
    assert.ok(!server.success);
    const fromServer = fieldErrorsOf(server.error);
    const fromBrowser = validateContact({ ...values, email: "sara@", message: "" });
    assert.equal(fromBrowser.email, fromServer.email);
    assert.equal(fromBrowser.message, fromServer.message);
  });
});
