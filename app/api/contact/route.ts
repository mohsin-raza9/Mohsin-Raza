import { createDuplicateGuard, createRateLimiter } from "@/lib/contact/guards";
import { handleContact, type ContactResult } from "@/lib/contact/handler";
import { mailerFromEnv } from "@/lib/contact/mailer";
import { clientIp, isAllowedOrigin, MAX_BODY_BYTES } from "@/lib/contact/request";
import type { ContactResponse } from "@/lib/contact/schema";

/** Needs Node (the email client and crypto), and must never be cached. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* These live as long as the server instance does (see lib/contact/guards.ts). */
const limiter = createRateLimiter();
const duplicates = createDuplicateGuard();

function reply(body: ContactResponse, status: number, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function respond(result: ContactResult) {
  return reply(result.body, result.status, result.headers);
}

/** The public contact form posts here. There is no login and no session of any kind. */
export async function POST(request: Request) {
  if (!isAllowedOrigin(request.headers)) {
    return reply({ ok: false, code: "forbidden", message: "This request did not come from the contact page." }, 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return reply({ ok: false, code: "bad_request", message: "The form data could not be read." }, 415);
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return reply({ ok: false, code: "too_large", message: "That message is too large to send." }, 413);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return reply({ ok: false, code: "too_large", message: "That message is too large to send." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ ok: false, code: "bad_request", message: "The form data could not be read." }, 400);
  }

  try {
    return respond(
      await handleContact(
        { ip: clientIp(request.headers), body },
        {
          mailer: mailerFromEnv(),
          limiter,
          duplicates,
          now: Date.now,
          log: (message) => console.error(`[contact] ${message}`),
        },
      ),
    );
  } catch (error) {
    console.error("[contact] unexpected error", error instanceof Error ? error.message : "unknown");
    return reply({ ok: false, code: "error", message: "Something went wrong on my side. Please try again." }, 500);
  }
}

/** Anything but POST is refused. */
export function GET() {
  return reply({ ok: false, code: "bad_request", message: "Use the form on the contact page." }, 405, { Allow: "POST" });
}
