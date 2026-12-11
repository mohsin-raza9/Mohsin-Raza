import { createHash } from "node:crypto";

/**
 * Spam guards that live in the server's memory.
 *
 * On a serverless host each running instance has its own memory, so these limits
 * are per instance: good against a burst from one visitor, not against a determined
 * attacker. Add a firewall rate-limit rule at the host for anything stronger.
 */

export interface RateLimiter {
  /** Counts one attempt. Returns how many seconds to wait when the visitor is over the limit. */
  hit(key: string, now: number): { allowed: true } | { allowed: false; retryAfter: number };
}

export function createRateLimiter(max = 6, windowMs = 10 * 60_000, maxKeys = 5_000): RateLimiter {
  const hits = new Map<string, number[]>();

  return {
    hit(key, now) {
      const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return { allowed: false, retryAfter: Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000)) };
      }
      recent.push(now);
      // re-insert so the visitors seen longest ago sit first, and drop those if the map grows too big
      hits.delete(key);
      hits.set(key, recent);
      while (hits.size > maxKeys) {
        const oldest = hits.keys().next().value;
        if (oldest === undefined) break;
        hits.delete(oldest);
      }
      return { allowed: true };
    },
  };
}

export interface DuplicateGuard {
  /** Reserves the enquiry. False when the same one is being sent, or was sent recently. */
  reserve(fingerprint: string, now: number): boolean;
  /** The enquiry was delivered: keep it blocked for the whole window. */
  confirm(fingerprint: string, now: number): void;
  /** Delivery failed: let the visitor try again straight away. */
  release(fingerprint: string): void;
}

export function createDuplicateGuard(windowMs = 60 * 60_000, maxEntries = 2_000): DuplicateGuard {
  /** fingerprint -> time it stops counting; `Infinity` while the send is still running */
  const seen = new Map<string, number>();

  function prune(now: number) {
    for (const [key, until] of seen) {
      if (until <= now) seen.delete(key);
    }
    while (seen.size > maxEntries) {
      const oldest = seen.keys().next().value;
      if (oldest === undefined) break;
      seen.delete(oldest);
    }
  }

  return {
    reserve(fingerprint, now) {
      prune(now);
      if (seen.has(fingerprint)) return false;
      seen.set(fingerprint, Number.POSITIVE_INFINITY);
      return true;
    },
    confirm(fingerprint, now) {
      seen.delete(fingerprint);
      seen.set(fingerprint, now + windowMs);
    },
    release(fingerprint) {
      seen.delete(fingerprint);
    },
  };
}

/** Same person, same words: one fingerprint, whatever the spacing or letter case. */
export function fingerprintOf(email: string, message: string) {
  const text = message.toLowerCase().replace(/\s+/g, " ").trim();
  return createHash("sha256").update(`${email}\n${text}`).digest("hex");
}
