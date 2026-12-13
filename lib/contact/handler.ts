import { buildMail } from "./email";
import { fingerprintOf, type DuplicateGuard, type RateLimiter } from "./guards";
import type { Mailer } from "./mailer";
import { contactSchema, fieldErrorsOf, type ContactResponse } from "./schema";

export interface ContactDeps {
  /** Null when the email service is not configured. */
  mailer: Mailer | null;
  limiter: RateLimiter;
  duplicates: DuplicateGuard;
  now: () => number;
  log?: (message: string) => void;
}

export interface ContactResult {
  status: number;
  body: ContactResponse;
  headers?: Record<string, string>;
}

export const SUCCESS_MESSAGE =
  "Your message has been sent successfully! Thank you for reaching out. I'll review your project details and get back to you.";

/** Shown whenever the email could not be sent, so nobody is told a message went out when it did not. */
export const SEND_FAILED_MESSAGE = "Your message could not be sent, so nothing was delivered. Please try again in a moment.";

/** Name of the hidden field that only bots fill in. */
export const HONEYPOT_FIELD = "referral_code";

/**
 * The whole contact flow, without any HTTP details so it can be tested directly.
 * Success is returned only after the mailer confirmed delivery.
 */
export async function handleContact(request: { ip: string; body: unknown }, deps: ContactDeps): Promise<ContactResult> {
  const now = deps.now();

  const limit = deps.limiter.hit(request.ip, now);
  if (!limit.allowed) {
    return {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter) },
      body: {
        ok: false,
        code: "rate_limited",
        message: "Too many attempts from this connection. Please wait a few minutes and try again.",
      },
    };
  }

  if (typeof request.body !== "object" || request.body === null || Array.isArray(request.body)) {
    return { status: 400, body: { ok: false, code: "bad_request", message: "The form data could not be read." } };
  }

  // A person never sees this field. Anything in it is a bot, which gets a quiet "ok" and no email.
  const trap = (request.body as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: 200, body: { ok: true, message: SUCCESS_MESSAGE } };
  }

  const parsed = contactSchema.safeParse(request.body);
  if (!parsed.success) {
    return {
      status: 422,
      body: {
        ok: false,
        code: "invalid",
        message: "Some details need another look.",
        fieldErrors: fieldErrorsOf(parsed.error),
      },
    };
  }
  const input = parsed.data;

  if (!deps.mailer) {
    // the visitor needs nothing about the setup; the reason goes to the server log only
    deps.log?.("RESEND_API_KEY is not set, so the enquiry was not sent.");
    return {
      status: 503,
      body: { ok: false, code: "not_configured", message: SEND_FAILED_MESSAGE },
    };
  }

  const fingerprint = fingerprintOf(input.email, input.message);
  if (!deps.duplicates.reserve(fingerprint, now)) {
    return {
      status: 409,
      body: {
        ok: false,
        code: "duplicate",
        message: "This exact enquiry was already sent. There is no need to send it again; I will reply to your email address.",
      },
    };
  }

  /*
   * The provider ignores a repeat of the same key, which also covers two requests that land on
   * different server instances at once. The key changes every minute so that a retry after a
   * failed attempt is never mistaken for the failed one.
   */
  const idempotencyKey = `${fingerprint}-${Math.floor(now / 60_000)}`;

  try {
    await deps.mailer.send(buildMail(input, new Date(now)), idempotencyKey);
    deps.duplicates.confirm(fingerprint, now);
    return { status: 200, body: { ok: true, message: SUCCESS_MESSAGE } };
  } catch (error) {
    deps.duplicates.release(fingerprint);
    deps.log?.(`Delivery failed: ${error instanceof Error ? error.message : "unknown error"}`);
    return {
      status: 502,
      body: { ok: false, code: "delivery_failed", message: SEND_FAILED_MESSAGE },
    };
  }
}
