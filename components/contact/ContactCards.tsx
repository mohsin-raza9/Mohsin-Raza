"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { Rise } from "@/components/motion/Rise";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/** Copies text, with a fallback for browsers or pages where the clipboard API is not allowed. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }
}

/** Copy button: text on wider screens (its width is fixed so "Copied" never moves the card), an icon on phones. */
function CopyButton({ text, what }: { text: string; what: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    setState((await copyText(text)) ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  };

  const Icon = state === "copied" ? Check : Copy;
  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex h-11 min-w-[4.75rem] flex-none items-center justify-center rounded-button-sm border border-line-2 bg-white px-3.5 text-sm font-semibold max-phone:w-11 max-phone:min-w-0 max-phone:px-0",
          "transition-[border-color,color] duration-300 hover:border-ink",
          state === "copied" && "border-green text-green hover:border-green",
        )}
      >
        <Icon aria-hidden className="size-4 phone:hidden" />
        <span className="max-phone:sr-only">{state === "copied" ? "Copied" : state === "failed" ? "Ctrl+C" : "Copy"}</span>
        <span className="sr-only"> {what}</span>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? `${what} copied to the clipboard.` : state === "failed" ? `Could not copy. Select the ${what} and copy it by hand.` : ""}
      </span>
    </>
  );
}

/** The LinkedIn "in" mark, drawn as an outlined square like the other two tile glyphs. */
function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[1.375rem]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M8 11v5" />
      <path d="M8 8.01v.01" />
      <path d="M12 16v-5" />
      <path d="M12 13a2.25 2.25 0 0 1 4.5 0V16" />
    </svg>
  );
}

const card =
  "flex h-full items-center gap-3 rounded-[1.25rem] border border-line bg-white/80 p-3.5 backdrop-blur-sm phone:gap-3.5 phone:p-[1.125rem] transition-[transform,box-shadow,border-color] duration-300 ease-brand motion-safe:hover:-translate-y-0.5 hover:border-line-2 hover:shadow-[0_18px_36px_-22px_rgb(0_0_0/0.35)]";
const tile = "grid size-10 flex-none phone:size-[2.875rem] place-items-center rounded-xl text-white max-[23.9375rem]:hidden";
const label = "text-[0.8125rem] leading-tight text-mute";
const value = "block text-[0.9rem] leading-snug font-semibold tracking-[-0.01em] phone:text-base";

/** The handle at the end of a profile URL, for example "mohsin-raza-82583939a". */
function handleOf(url: string) {
  try {
    return new URL(url).pathname.split("/").filter(Boolean).pop() ?? url;
  } catch {
    return url;
  }
}

/** Email, WhatsApp and LinkedIn, taken from data/site.ts. Nothing here is typed in by hand. */
export function ContactCards() {
  // the address may break after the @ on narrow screens, never in the middle of a word
  const [mailName, mailDomain] = site.email.split("@");
  const linkedin = site.socials.find((social) => social.label === "LinkedIn" && social.href);
  const chat = site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : "";

  return (
    <ul
      className="grid grid-cols-[minmax(0,1fr)] gap-3 tablet:grid-cols-2 min-[80rem]:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)_minmax(0,1fr)]"
      aria-label="Ways to reach me"
    >
      <li className="tablet:col-span-2 min-[80rem]:col-span-1">
        <Rise delay={0.5} className="h-full">
          <div className={cn(card, "shadow-[0_18px_36px_-24px_rgb(0_0_0/0.3)]")}>
            <span aria-hidden className={cn(tile, "bg-ink")}>
              <Mail className="size-[1.375rem]" strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className={label}>Email</p>
              <a href={`mailto:${site.email}`} className={cn(value, "[overflow-wrap:anywhere] underline-offset-4 hover:underline")}>
                {mailName}@<wbr />
                {mailDomain}
              </a>
            </div>
            <CopyButton text={site.email} what="email address" />
          </div>
        </Rise>
      </li>

      {chat && (
        <li>
          <Rise delay={0.58} className="h-full">
            <div className={card}>
              <span aria-hidden className={cn(tile, "bg-green")}>
                <MessageCircle className="size-[1.375rem]" strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <p className={label}>Phone · WhatsApp</p>
                <a
                  href={chat}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Chat on WhatsApp: ${site.whatsapp}`}
                  className={cn(value, "underline-offset-4 hover:underline")}
                >
                  {site.whatsapp}
                </a>
              </div>
              <CopyButton text={site.whatsapp} what="phone number" />
            </div>
          </Rise>
        </li>
      )}

      {linkedin && (
        <li>
          <Rise delay={0.66} className="h-full">
            <a href={linkedin.href} target="_blank" rel="noreferrer" className={card}>
              <span aria-hidden className={cn(tile, "bg-blue")}>
                <LinkedInGlyph />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn(label, "block")}>LinkedIn</span>
                <span className={cn(value, "[overflow-wrap:anywhere]")}>{handleOf(linkedin.href)}</span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 flex-none" strokeWidth={1.75} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Rise>
        </li>
      )}
    </ul>
  );
}
