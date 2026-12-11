"use client";

import { ButtonArrow, buttonClass } from "@/components/ui/Button";
import { services } from "@/data/content";
import { site } from "@/data/site";

const field = "mt-2 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-base text-ink";

/**
 * No server needed: this opens the visitor's email app with the message filled in.
 */
export function ContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("kind")} project for ${data.get("name")}`;
    const body = `${data.get("message")}\n\nFrom ${data.get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="slab space-y-5 bg-white p-6 sm:p-8">
      <label className="block font-semibold">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block font-semibold">
        What do you need?
        <select name="kind" className={field}>
          {services.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className="block font-semibold">
        About the project
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button type="submit" className={buttonClass("primary")}>
        Open email draft
        <ButtonArrow />
      </button>
      <p className="text-sm text-muted">This opens your email app with the message filled in. You send it from there.</p>
    </form>
  );
}
