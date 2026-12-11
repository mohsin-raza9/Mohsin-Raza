import { enquiryTypes, limits } from "@/data/contact";

/**
 * The form's quick checks in the browser. They match lib/contact/schema.ts (which
 * the server runs, and which has the last word) without loading the validation
 * library on the page.
 */
export interface ContactValues {
  name: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  /** The hidden field that only bots fill in. */
  referral_code: string;
}

export type FieldErrors = Partial<Record<"name" | "email" | "service" | "message", string>>;

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function validateField(field: keyof FieldErrors, values: ContactValues): string | undefined {
  switch (field) {
    case "name": {
      const name = values.name.replace(/\s+/g, " ").trim();
      if (name.length < limits.nameMin) return "Enter your name.";
      if (name.length > limits.nameMax) return `Keep your name under ${limits.nameMax} characters.`;
      return undefined;
    }
    case "email": {
      const email = values.email.trim();
      if (!email) return "Enter your email address.";
      if (email.length > limits.emailMax) return "That email address is too long.";
      if (!EMAIL.test(email)) return "Enter a valid email address, like name@example.com.";
      return undefined;
    }
    case "service":
      return (enquiryTypes as readonly string[]).includes(values.service) ? undefined : "Choose what you are looking for.";
    case "message": {
      const message = values.message.trim();
      if (!message) return "Tell me about your project.";
      if (message.length < limits.messageMin) return `Add a few more details (at least ${limits.messageMin} characters).`;
      if (message.length > limits.messageMax) return `Keep the details under ${limits.messageMax} characters.`;
      return undefined;
    }
  }
}

/** The fields that must be filled in, in the order they appear on the page. */
export const requiredFields = ["name", "email", "service", "message"] as const;

export function validateContact(values: ContactValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of requiredFields) {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  }
  return errors;
}
