"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState("");

  function validate() {
    const next: Record<string, string> = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) next.name = "Name is required";
    if (!email) next.email = "Email is required";
    else if (!EMAIL_REGEX.test(email))
      next.email = "Please enter a valid email address";
    if (!message) next.message = "Message is required";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot) return;

    setErrors({});
    setErrorMessage("");
    if (!validate()) return;

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          website: honeypot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
            "We couldn't send your message. Please try again later."
        );
      }

      setStatus("success");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setErrorMessage(message);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-lg bg-charcoal-light border border-gold/30 p-8 text-center"
      >
        <p className="font-serif text-xl text-gold">Message sent.</p>
        <p className="mt-2 text-cream/80">
          We will get back to you as soon as possible.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-lg bg-charcoal-light p-6 md:p-8"
    >
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-cream/90 mb-2"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData((p) => ({ ...p, name: e.target.value }))
          }
          disabled={status === "loading"}
          className={`w-full rounded-md bg-charcoal px-4 py-3 text-cream placeholder:text-cream/50 border focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold disabled:opacity-60 ${
            errors.name ? "border-burgundy" : "border-cream/20"
          }`}
          placeholder="Your name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-burgundy">{errors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-cream/90 mb-2"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={formData.email}
          onChange={(e) =>
            setFormData((p) => ({ ...p, email: e.target.value }))
          }
          disabled={status === "loading"}
          className={`w-full rounded-md bg-charcoal px-4 py-3 text-cream placeholder:text-cream/50 border focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold disabled:opacity-60 ${
            errors.email ? "border-burgundy" : "border-cream/20"
          }`}
          placeholder="your@email.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-burgundy">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="block text-sm font-medium text-cream/90 mb-2"
        >
          Phone <span className="text-cream/50 font-normal">(optional)</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          value={formData.phone}
          onChange={(e) =>
            setFormData((p) => ({ ...p, phone: e.target.value }))
          }
          disabled={status === "loading"}
          className="w-full rounded-md bg-charcoal px-4 py-3 text-cream placeholder:text-cream/50 border border-cream/20 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold disabled:opacity-60"
          placeholder="(555) 555-5555"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-cream/90 mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={formData.message}
          onChange={(e) =>
            setFormData((p) => ({ ...p, message: e.target.value }))
          }
          disabled={status === "loading"}
          className={`w-full rounded-md bg-charcoal px-4 py-3 text-cream placeholder:text-cream/50 border border-cream/20 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold resize-none disabled:opacity-60 ${
            errors.message ? "border-burgundy" : ""
          }`}
          placeholder="Your message"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-burgundy">{errors.message}</p>
        )}
      </div>

      {status === "error" && errorMessage && (
        <p role="alert" className="text-sm text-burgundy">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-gold px-6 py-3 font-sans font-medium text-charcoal hover:bg-gold-light transition-colors disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
    </motion.form>
  );
}
