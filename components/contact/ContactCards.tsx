"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin, Mail, Share2 } from "lucide-react";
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

function CopyButton({ text }: { text: string }) {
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
          "inline-flex h-9 flex-none items-center justify-center gap-1.5 rounded-button-sm border border-line-2 bg-white px-3 text-sm font-semibold max-phone:w-9 max-phone:px-0",
          "transition-[border-color,background-color,color] duration-300 hover:border-ink",
          state === "copied" && "border-green text-green hover:border-green",
        )}
      >
        <Icon aria-hidden className="size-3.5" />
        <span className="max-phone:sr-only">
          {state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C" : "Copy"}
        </span>
        <span className="sr-only"> email address</span>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied to the clipboard." : state === "failed" ? "Could not copy. Select the address and copy it by hand." : ""}
      </span>
    </>
  );
}

const card =
  "flex h-full items-center gap-3.5 rounded-[1.25rem] border border-line bg-white/80 p-[1.125rem] backdrop-blur-sm";
const tile = "grid size-11 flex-none place-items-center max-[24rem]:hidden rounded-button-sm border border-line bg-white text-ink";
const link =
  "inline-flex items-center gap-0.5 text-sm font-semibold underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-ink";

/** Email, location and links, taken from data/site.ts. Nothing here is typed in by hand. */
export function ContactCards() {
  // the address may break after the @ on narrow screens, never in the middle of a word
  const [mailName, mailDomain] = site.email.split("@");
  const elsewhere = [
    ...site.socials.filter((social) => social.href).map((social) => ({ label: social.label, href: social.href })),
    ...(site.whatsapp
      ? [{ label: "WhatsApp", href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` }]
      : []),
  ];

  return (
    <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 tablet:grid-cols-2 min-[80rem]:grid-cols-[minmax(0,1.55fr)_minmax(0,0.9fr)_minmax(0,1.2fr)]" aria-label="Ways to reach me">
      <li className="tablet:col-span-2 min-[80rem]:col-span-1">
        <Rise delay={0.5} className={card}>
          <span aria-hidden className={tile}>
            <Mail className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-label text-mute">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="block text-[0.9375rem] leading-snug font-semibold [overflow-wrap:anywhere] underline-offset-4 hover:underline"
            >
              {mailName}@<wbr />
              {mailDomain}
            </a>
          </div>
          <CopyButton text={site.email} />
        </Rise>
      </li>

      <li>
        <Rise delay={0.58} className={card}>
          <span aria-hidden className={tile}>
            <MapPin className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-label text-mute">Location</p>
            <p className="text-[0.9375rem] font-semibold">{site.location}</p>
          </div>
        </Rise>
      </li>

      <li>
        <Rise delay={0.66} className={card}>
          <span aria-hidden className={tile}>
            <Share2 className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-label text-mute">Find me on</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer" className={link}>
                    {item.label}
                    <ArrowUpRight aria-hidden className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Rise>
      </li>
    </ul>
  );
}
