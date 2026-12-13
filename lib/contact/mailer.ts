import { Resend } from "resend";
import { site } from "@/data/site";
import type { OutgoingMail } from "./email";

/** Anything that can deliver the enquiry. Tests pass a fake one. */
export interface Mailer {
  /** Resolves when the provider accepted the email; throws when it did not. */
  send(mail: OutgoingMail, idempotencyKey: string): Promise<void>;
}

/** Thrown when delivery was attempted and failed. The message is safe to log. */
export class DeliveryError extends Error {}

/** Resend's shared test sender. It only delivers to the email address of the Resend account itself. */
const TEST_SENDER = "Portfolio Contact <onboarding@resend.dev>";

/**
 * Reads the three environment variables (see .env.example). Returns null when the
 * API key is missing, so the route can say the form is not set up yet instead of
 * pretending an email went out.
 */
export function mailerFromEnv(env: Record<string, string | undefined> = process.env): Mailer | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;

  const to = env.CONTACT_TO_EMAIL?.trim() || site.email;
  const from = env.CONTACT_FROM_EMAIL?.trim() || TEST_SENDER;
  const resend = new Resend(apiKey);

  return {
    async send(mail, idempotencyKey) {
      const { data, error } = await resend.emails.send(
        { from, to, replyTo: mail.replyTo, subject: mail.subject, html: mail.html, text: mail.text },
        { idempotencyKey },
      );
      if (error) throw new DeliveryError(`Resend refused the email (${error.name}): ${error.message}`);
      // Resend answers with the id of the email it accepted; without one nothing was confirmed
      if (!data?.id) throw new DeliveryError("Resend did not confirm the email (no id came back).");
    },
  };
}
