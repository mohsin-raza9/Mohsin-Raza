import { siteUrl } from "@/lib/site-url";

/** The largest body the route reads. A real enquiry is a few kilobytes. */
export const MAX_BODY_BYTES = 20_000;

/**
 * Browsers send the page's origin with every POST. A request that names another
 * site is refused. Requests without the header (curl, server scripts) pass: the
 * form has no login to protect, and the rate limit still applies to them.
 */
export function isAllowedOrigin(headers: Headers, siteOrigin = siteUrl) {
  const origin = headers.get("origin");
  if (origin === null) return true;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const allowed = new Set<string>();
  for (const value of [headers.get("x-forwarded-host"), headers.get("host")]) {
    if (value) allowed.add(value.split(",")[0].trim());
  }
  try {
    allowed.add(new URL(siteOrigin).host);
  } catch {
    /* the configured site URL is not a valid URL: only the request's own host counts */
  }
  return allowed.has(originHost);
}

/** The visitor's address as the host reports it; only used to count attempts. */
export function clientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const candidate = forwarded || headers.get("x-real-ip")?.trim() || "unknown";
  return candidate.slice(0, 64);
}
