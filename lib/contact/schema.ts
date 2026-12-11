import { z } from "zod";
import { budgetRanges, enquiryTypes, limits, timelines } from "@/data/contact";

/** Control characters, except line breaks and tabs, which a message may contain. */
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
/** Any control character at all: names and emails are single-line values. */
const CONTROL_ANY = /[\u0000-\u001f\u007f]/g;

/** An optional dropdown: the empty choice means "not answered". */
function optionalChoice<const T extends readonly [string, ...string[]]>(values: T) {
  return z
    .union([z.enum(values), z.literal("")])
    .optional()
    .transform((value) => (value ? value : undefined));
}

export const contactSchema = z.object({
  name: z
    .string({ error: "Enter your name." })
    .transform((value) => value.replace(CONTROL_ANY, " ").replace(/\s+/g, " ").trim())
    .pipe(
      z
        .string()
        .min(limits.nameMin, "Enter your name.")
        .max(limits.nameMax, `Keep your name under ${limits.nameMax} characters.`),
    ),
  email: z
    .string({ error: "Enter your email address." })
    .trim()
    .toLowerCase()
    .max(limits.emailMax, "That email address is too long.")
    .pipe(z.email("Enter a valid email address, like name@example.com.")),
  service: z.enum(enquiryTypes, { error: "Choose what you are looking for." }),
  budget: optionalChoice(budgetRanges),
  timeline: optionalChoice(timelines),
  message: z
    .string({ error: "Tell me about your project." })
    .transform((value) => value.replace(/\r\n?/g, "\n").replace(CONTROL, "").trim())
    .pipe(
      z
        .string()
        .min(1, "Tell me about your project.")
        .min(limits.messageMin, `Add a few more details (at least ${limits.messageMin} characters).`)
        .max(limits.messageMax, `Keep the details under ${limits.messageMax} characters.`),
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** What the API sends back. `fieldErrors` lets the form mark the exact fields. */
export type ContactResponse =
  | { ok: true; message: string }
  | {
      ok: false;
      code: "invalid" | "bad_request" | "too_large" | "forbidden" | "rate_limited" | "duplicate" | "not_configured" | "delivery_failed" | "error";
      message: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
    };

/** First message per field, from a failed parse. */
export function fieldErrorsOf(error: z.ZodError): Partial<Record<ContactField, string>> {
  const out: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in out)) out[key as ContactField] = issue.message;
  }
  return out;
}
