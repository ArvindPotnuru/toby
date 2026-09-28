import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/seo-config";

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_PHONE = 20;
const MAX_MESSAGE = 5000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const honeypot =
      typeof body.website === "string" ? body.website.trim() : "";

    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }
    if (name.length > MAX_NAME) {
      return NextResponse.json({ error: "Name is too long." }, { status: 400 });
    }
    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email) || email.length > MAX_EMAIL) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }
    if (message.length > MAX_MESSAGE) {
      return NextResponse.json(
        { error: "Message is too long." },
        { status: 400 }
      );
    }
    if (phone.length > MAX_PHONE) {
      return NextResponse.json(
        { error: "Phone number is too long." },
        { status: 400 }
      );
    }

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
        `Contact form email is not configured. Missing in this environment: ${missing.join(
          ", "
        )}. Set it in Vercel and redeploy.`
      );
      return NextResponse.json(
        {
          error:
            "Contact form is temporarily unavailable. Please email us directly.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "America/New_York",
      dateStyle: "full",
      timeStyle: "short",
    });

    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "Phone: (not provided)",
      "",
      "Message:",
      message,
      "",
      `Submitted: ${timestamp}`,
    ].join("\n");

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: "New message from Toby Grill and Bar website",
      text: textBody,
    });

    if (error) {
      console.error("Failed to send contact email:", error.message);
      return NextResponse.json(
        { error: "We couldn't send your message. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
