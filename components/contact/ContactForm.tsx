"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, ChevronDown, Loader2, MailCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { buttonClasses } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { budgetRanges, enquiryTypes, formNote, limits, timelines } from "@/data/contact";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { ContactResponse } from "@/lib/contact/schema";
import {
  requiredFields,
  validateContact,
  validateField,
  type ContactValues,
  type FieldErrors,
} from "@/lib/contact/validate";
import { CookieNotice, CookieSettingsLink } from "./CookieNotice";
import styles from "./contact-form.module.css";

const empty: ContactValues = {
  name: "",
  email: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  referral_code: "",
};

type Status = "idle" | "sending" | "sent" | "error";

/** Gives up on a request that has not answered after this long, so the button never hangs. */
const REQUEST_TIMEOUT_MS = 20_000;

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, optional, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}>Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          <AlertCircle aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

/** The public enquiry form. No account or login: it posts straight to /api/contact. */
export function ContactForm() {
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;

  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // after a successful send, move focus to the confirmation so screen readers announce it
  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const set = (field: keyof ContactValues) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    // a mistake disappears as soon as the field is being fixed
    if (field in errors) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const check = (field: (typeof requiredFields)[number]) => () => {
    if (!values[field]) return; // an untouched field is not a mistake yet
    const error = validateField(field, values);
    setErrors((current) => ({ ...current, [field]: error }));
  };

  const focusFirst = (found: FieldErrors) => {
    const first = requiredFields.find((field) => found[field]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setNotice("");
    setStatus("idle");
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[name="name"]')?.focus());
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy.current) return;

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      setNotice("");
      focusFirst(found);
      return;
    }

    busy.current = true;
    setStatus("sending");
    setNotice("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      const data = (await response.json().catch(() => null)) as ContactResponse | null;

      if (data?.ok) {
        setStatus("sent");
        setNotice(data.message);
      } else if (data?.code === "duplicate") {
        // it did arrive the first time, so this is good news
        setStatus("sent");
        setNotice(data.message);
      } else if (data) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          focusFirst(data.fieldErrors);
        }
        setStatus("error");
        setNotice(data.message);
      } else {
        setStatus("error");
        setNotice(`Something went wrong (code ${response.status}), so nothing was sent. Please try again, or write to ${site.email}.`);
      }
    } catch {
      setStatus("error");
      setNotice(`The message could not reach the server, so nothing was sent. Check your connection and try again, or write to ${site.email}.`);
    } finally {
      clearTimeout(timer);
      busy.current = false;
    }
  };

  const sending = status === "sending";
  const describe = (field: keyof FieldErrors) => (errors[field] ? `${id(field)}-error` : undefined);

  return (
    <Reveal>
      <div id="contact-form" className={styles.card}>
        {status === "sent" ? (
          <div ref={done} tabIndex={-1} role="status" className={styles.done}>
            <span aria-hidden className={styles.tick}>
              <Check className="size-7" strokeWidth={2.25} />
            </span>
            <h2 className="mt-7 text-h3 font-semibold">Message sent</h2>
            <p className="mt-3 max-w-[34rem] text-lead text-mute">{notice}</p>
            <button type="button" onClick={reset} className={buttonClasses({ variant: "line", className: "mt-8" })}>
              Send another enquiry
            </button>
          </div>
        ) : (
          <>
            <Eyebrow>Share your project idea</Eyebrow>
            <SplitText text="Tell me about" faint="your project." className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold" />
            <p className="mt-4 max-w-[34rem] text-lead text-mute">
              Share your idea, your goals and what you want to create. I’ll review it and reply to your email.
            </p>

            <form ref={form} onSubmit={submit} noValidate aria-busy={sending} className={cn(styles.grid, "mt-8")}>
              <div className={styles.two}>
                <Field id={id("name")} label="Full name" error={errors.name}>
                  <input
                    id={id("name")}
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={limits.nameMax}
                    placeholder="Your name"
                    className={styles.control}
                    value={values.name}
                    onChange={set("name")}
                    onBlur={check("name")}
                    disabled={sending}
                    aria-required="true"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describe("name")}
                  />
                </Field>
                <div className="max-tablet:mt-5">
                  <Field id={id("email")} label="Email address" error={errors.email}>
                    <input
                      id={id("email")}
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={limits.emailMax}
                      placeholder="you@example.com"
                      className={styles.control}
                      value={values.email}
                      onChange={set("email")}
                      onBlur={check("email")}
                      disabled={sending}
                      aria-required="true"
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={describe("email")}
                    />
                  </Field>
                </div>
              </div>

              <Field id={id("service")} label="What are you looking for?" error={errors.service}>
                <div className={styles.selectWrap}>
                  <select
                    id={id("service")}
                    name="service"
                    required
                    className={styles.control}
                    value={values.service}
                    onChange={set("service")}
                    disabled={sending}
                    aria-required="true"
                    aria-invalid={errors.service ? true : undefined}
                    aria-describedby={describe("service")}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden className={styles.chevron} />
                </div>
              </Field>

              <div className={styles.two}>
                <Field id={id("budget")} label="Project budget" optional>
                  <div className={styles.selectWrap}>
                    <select
                      id={id("budget")}
                      name="budget"
                      className={styles.control}
                      value={values.budget}
                      onChange={set("budget")}
                      disabled={sending}
                    >
                      <option value="">Select a range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                    <ChevronDown aria-hidden className={styles.chevron} />
                  </div>
                </Field>
                <div className="max-tablet:mt-5">
                  <Field id={id("timeline")} label="Project timeline" optional>
                    <div className={styles.selectWrap}>
                      <select
                        id={id("timeline")}
                        name="timeline"
                        className={styles.control}
                        value={values.timeline}
                        onChange={set("timeline")}
                        disabled={sending}
                      >
                        <option value="">Select a timeline</option>
                        {timelines.map((timeline) => (
                          <option key={timeline} value={timeline}>
                            {timeline}
                          </option>
                        ))}
                      </select>
                      <ChevronDown aria-hidden className={styles.chevron} />
                    </div>
                  </Field>
                </div>
              </div>

              <Field id={id("message")} label="Project details" error={errors.message}>
                <textarea
                  id={id("message")}
                  name="message"
                  rows={6}
                  maxLength={limits.messageMax}
                  placeholder="Tell me about your project, required features, goals and ideas..."
                  className={styles.control}
                  value={values.message}
                  onChange={set("message")}
                  onBlur={check("message")}
                  disabled={sending}
                  aria-required="true"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describe("message")}
                />
                <p className={styles.note}>
                  <MailCheck aria-hidden />
                  <span>
                    <strong>{formNote.title}</strong> {formNote.text}
                  </span>
                </p>
              </Field>

              {/* bot trap: people never see or reach this field */}
              <div aria-hidden className={styles.trap}>
                <label htmlFor={id("trap")}>Leave this field empty</label>
                <input
                  id={id("trap")}
                  name="referral_code"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.referral_code}
                  onChange={set("referral_code")}
                />
              </div>

              {status === "error" && (
                <div role="alert" className={styles.banner}>
                  <AlertCircle aria-hidden />
                  <p>{notice}</p>
                </div>
              )}

              <div className="flex flex-col gap-4 tablet:flex-row tablet:items-center tablet:justify-between">
                <button
                  type="submit"
                  disabled={sending}
                  className={buttonClasses({
                    className: "w-full tablet:w-auto disabled:pointer-events-none disabled:opacity-70",
                  })}
                >
                  {sending ? (
                    <>
                      <Loader2 aria-hidden className={cn("size-4", styles.spinner)} />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Project Enquiry
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      />
                    </>
                  )}
                </button>
                <p className="text-sm text-mute">
                  Prefer email? Write to{" "}
                  <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4">
                    {site.email}
                  </a>
                </p>
              </div>
            </form>
            <p className="mt-6 text-right">
              <CookieSettingsLink />
            </p>
          </>
        )}
        <CookieNotice />
      </div>
    </Reveal>
  );
}
