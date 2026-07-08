"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/fde59f564c51d4489f349d64c77576c7";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) return;
    if (!email.trim()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          _subject: "New newsletter signup — Toby Grill and Bar",
          _template: "table",
          _captcha: "false",
          source: "tobygrillandbar.com newsletter signup",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === "false") {
        throw new Error(
          data.message ||
            "We couldn't sign you up just now. Please try again in a moment."
        );
      }

      setStatus("success");
      setEmail("");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setErrorMessage(message);
      setStatus("error");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-gold/30 bg-charcoal-light p-8 shadow-xl md:p-10"
    >
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-serif text-2xl text-cream md:text-3xl">
          Be the first to know when Toby opens
        </h2>
        <p className="mt-3 text-cream/80">
          Join our mailing list for exclusive updates and opening announcements.
        </p>

        {status === "success" ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 rounded-lg border border-cream/15 bg-charcoal py-4 font-medium text-cream"
          >
            Thank you! We&apos;ll be in touch soon.
          </motion.p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            noValidate
          >
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={status === "loading"}
              aria-label="Email address"
              className="flex-1 rounded-lg border border-cream/20 bg-charcoal px-4 py-3 text-cream placeholder:text-cream/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-lg bg-gold px-6 py-3 font-medium text-charcoal transition-colors hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal-light disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            role="alert"
            className="mt-4 text-sm text-burgundy"
          >
            {errorMessage}
          </motion.p>
        )}
      </div>
    </motion.section>
  );
}
