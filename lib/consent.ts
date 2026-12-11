"use client";

import { useSyncExternalStore } from "react";

/**
 * The visitor's cookie choice, kept in this browser only (localStorage), never sent anywhere.
 * "necessary" is always on. Analytics and marketing stay off until the visitor allows them,
 * and any script added to the site later should check `readConsent()` before it runs.
 */
export interface Consent {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  /** ISO time of the choice. */
  decidedAt: string;
}

export const CONSENT_KEY = "mr-cookie-consent-v1";

type Snapshot = Consent | null | "unknown";

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedValue: Consent | null = null;
/** Kept for this visit when the browser blocks storage, so the notice does not come back after a choice. */
let memory: Consent | null = null;
let panelOpen = false;

function parse(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<Consent>;
    if (typeof data.analytics !== "boolean" || typeof data.marketing !== "boolean") return null;
    return { necessary: true, analytics: data.analytics, marketing: data.marketing, decidedAt: String(data.decidedAt ?? "") };
  } catch {
    return null;
  }
}

/** The saved choice, or null when the visitor has not chosen yet (or storage is blocked). */
export function readConsent(): Consent | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(CONSENT_KEY);
  } catch {
    /* storage can be blocked: treat it as "not chosen" */
  }
  // the same object is returned until the stored text changes, which useSyncExternalStore needs
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parse(raw);
  }
  return cachedValue ?? memory;
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function saveConsent(choice: Pick<Consent, "analytics" | "marketing">) {
  const value: Consent = { necessary: true, ...choice, decidedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    /* the choice still applies for this visit */
  }
  memory = value;
  cachedRaw = undefined;
  panelOpen = false;
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY) {
      cachedRaw = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** "unknown" on the server and during hydration, then the saved choice or null. */
export function useConsent(): Snapshot {
  return useSyncExternalStore<Snapshot>(subscribe, readConsent, () => "unknown");
}

/** Lets the "Cookie settings" link in the form reopen the panel after a choice was made. */
export function openConsentSettings() {
  panelOpen = true;
  emit();
}

export function closeConsentSettings() {
  panelOpen = false;
  emit();
}

export function useConsentSettingsOpen(): boolean {
  return useSyncExternalStore(subscribe, () => panelOpen, () => false);
}
