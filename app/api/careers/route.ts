import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/seo-config";
import {
  EMAIL_REGEX,
  MAX_EMAIL_LENGTH,
  MAX_FILES,
  MAX_FILE_BYTES,
  MAX_NAME_LENGTH,
  MAX_OTHER_POSITION_LENGTH,
  MAX_PHONE_LENGTH,
  MAX_TOTAL_BYTES,
  OTHER_POSITION,
  POSITIONS,
  formatBytes,
  hasAcceptedExtension,
  isAcceptedMimeType,
  isValidPhone,
} from "@/lib/careers";

/**
 * Careers applications. Mirrors the contact route — same Resend client, same
 * environment variables, same honeypot, same shape of error responses — and
 * adds multipart parsing so a résumé and cover letter can ride along as
 * attachments.
 */

/**
 * Best-effort flood control, keyed by client IP.
 *
 * The contact route has none, so there is nothing to reuse here. This is
 * deliberately modest: the map lives in the memory of one serverless
 * instance, so it resets on cold start and is not shared between concurrent
 * instances. It stops the same client hammering a file-upload endpoint,
 * which is worth having, but it is not a substitute for a shared store or a
 * platform-level rule. Treat it as a speed bump.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  submissions.set(ip, recent);
  return recent.length >= RATE_LIMIT_MAX;
}

/**
 * Counted only once an application has actually been sent, so an applicant
 * who mistypes their email several times is never locked out — rejected
 * submissions cost nothing against the limit.
 */
function recordSubmission(ip: string) {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  recent.push(now);
  submissions.set(ip, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (submissions.size > 500) {
    for (const [key, times] of submissions) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        submissions.delete(key);
      }
    }
  }
}

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "You have submitted several applications recently. Please try again later.",
        },
        { status: 429 }
      );
    }

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      // A body over the platform's limit fails here, before any field is read.
      return badRequest(
        "We couldn't read your application. Your files may be too large."
      );
    }

    const text = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value.trim() : "";
    };

    // Same hidden field as the contact form: a filled-in value means a bot, so
    // accept and discard rather than telling it why it failed.
    if (text("website")) {
      return NextResponse.json({ ok: true });
    }

    const name = text("name");
    const email = text("email");
    const phone = text("phone");
    const otherPosition = text("otherPosition");
    const positions = form
      .getAll("positions")
      .filter((p): p is string => typeof p === "string")
      .map((p) => p.trim())
      .filter(Boolean);

    if (!name) return badRequest("Name is required.");
    if (name.length > MAX_NAME_LENGTH) return badRequest("Name is too long.");

    if (!phone) return badRequest("Phone number is required.");
    if (phone.length > MAX_PHONE_LENGTH)
      return badRequest("Phone number is too long.");
    if (!isValidPhone(phone))
      return badRequest("Please enter a valid phone number.");

    if (!email) return badRequest("Email is required.");
    if (!EMAIL_REGEX.test(email) || email.length > MAX_EMAIL_LENGTH)
      return badRequest("Please enter a valid email address.");

    if (positions.length === 0)
      return badRequest("Please choose at least one position.");
    const unknown = positions.filter(
      (p) => !POSITIONS.includes(p as (typeof POSITIONS)[number])
    );
    if (unknown.length > 0)
      return badRequest("Please choose positions from the list.");

    const wantsOther = positions.includes(OTHER_POSITION);
    if (wantsOther && !otherPosition)
      return badRequest("Please tell us which role you're interested in.");
    if (otherPosition.length > MAX_OTHER_POSITION_LENGTH)
      return badRequest("The role description is too long.");

    // ---- documents ----------------------------------------------------
    const uploads = form
      .getAll("documents")
      .filter((f): f is File => f instanceof File && f.size > 0);

    if (uploads.length > MAX_FILES)
      return badRequest(`Please attach no more than ${MAX_FILES} files.`);

    let total = 0;
    for (const file of uploads) {
      if (!hasAcceptedExtension(file.name))
        return badRequest(
          `"${file.name}" is not an accepted format. Please upload a PDF, DOC, or DOCX file.`
        );
      // Secondary check: a generic or absent type is tolerated, since the
      // extension has already been checked, but something specific and wrong
      // is refused.
      if (!isAcceptedMimeType(file.type)) {
        return badRequest(
          `"${file.name}" is not an accepted format. Please upload a PDF, DOC, or DOCX file.`
        );
      }
      if (file.size > MAX_FILE_BYTES)
        return badRequest(
          `"${file.name}" is ${formatBytes(file.size)}. Each file must be ${formatBytes(
            MAX_FILE_BYTES
          )} or smaller.`
        );
      total += file.size;
    }
    if (total > MAX_TOTAL_BYTES)
      return badRequest(
        `Your files total ${formatBytes(total)}. Please keep them under ${formatBytes(
          MAX_TOTAL_BYTES
        )} combined.`
      );

    // ---- send ---------------------------------------------------------
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL_TO || siteConfig.email;
    const from = process.env.CONTACT_EMAIL_FROM;

    if (!apiKey || !from) {
      // Name the variable that is actually missing, so this is diagnosable
      // from the logs without guesswork. Values are never logged.
      const missing = [
        !apiKey && "RESEND_API_KEY",
        !from && "CONTACT_EMAIL_FROM",
      ].filter(Boolean);
      console.error(
        `Careers email is not configured. Missing in this environment: ${missing.join(
          ", "
        )}. Set it in Vercel and redeploy.`
      );
      return NextResponse.json(
        {
          error:
            "Applications are temporarily unavailable. Please email us directly.",
        },
        { status: 503 }
      );
    }

    const attachments = await Promise.all(
      uploads.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()).toString("base64"),
      }))
    );

    const positionList = positions
      .map((p) =>
        p === OTHER_POSITION && otherPosition
          ? `${OTHER_POSITION} (${otherPosition})`
          : p
      )
      .join(", ");

    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "America/New_York",
      dateStyle: "full",
      timeStyle: "short",
    });

    const textBody = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Positions of interest: ${positionList}`,
      "",
      uploads.length > 0
        ? `Attached documents (${uploads.length}):`
        : "Attached documents: none",
      ...uploads.map((f) => `  - ${f.name} (${formatBytes(f.size)})`),
      "",
      `Submitted: ${timestamp}`,
    ].join("\n");

    const { error } = await resendSend(apiKey, {
      from,
      to,
      replyTo: email,
      subject: `Careers Application – ${name} – ${positionList}`,
      text: textBody,
      attachments,
    });

    // The documents go out in the same request as the message, so a clean
    // result here means the attachments were accepted too. Nothing is
    // reported as received unless this succeeded.
    if (error) {
      console.error("Failed to send careers email:", error.message);
      return NextResponse.json(
        {
          error:
            "We couldn't submit your application. Please try again in a moment.",
        },
        { status: 502 }
      );
    }

    recordSubmission(ip);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

type SendArgs = {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  attachments: { filename: string; content: string }[];
};

/** Thin wrapper so the attachment list can be omitted when it is empty. */
async function resendSend(apiKey: string, args: SendArgs) {
  const resend = new Resend(apiKey);
  const { attachments, ...rest } = args;
  return attachments.length > 0
    ? resend.emails.send({ ...rest, attachments })
    : resend.emails.send(rest);
}
