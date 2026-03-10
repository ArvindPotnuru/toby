"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = "Name is required";
    if (!formData.email.trim()) next.email = "Email is required";
    if (!formData.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    if (!validate()) return;
    setStatus("success");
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
      className="space-y-6 rounded-lg bg-charcoal-light p-6 md:p-8"
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-cream/90 mb-2">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
          className={`w-full rounded-md bg-charcoal-light px-4 py-3 text-cream placeholder:text-cream/50 border focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold ${
            errors.name ? "border-burgundy" : "border-charcoal"
          }`}
          placeholder="Your name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-burgundy">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-cream/90 mb-2">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
          className={`w-full rounded-md bg-charcoal-light px-4 py-3 text-cream placeholder:text-cream/50 border focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold ${
            errors.email ? "border-burgundy" : "border-charcoal"
          }`}
          placeholder="your@email.com"

        />
        {errors.email && (
          <p className="mt-1 text-sm text-burgundy">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-cream/90 mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
          className={`w-full rounded-md bg-charcoal-light px-4 py-3 text-cream placeholder:text-cream/50 border border-charcoal focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold resize-none ${
            errors.message ? "border-burgundy" : ""
          }`}
          placeholder="Your message"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-burgundy">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-gold px-6 py-3 font-sans font-medium text-charcoal hover:bg-gold-light transition-colors"
      >
        Send Message
      </button>

      {/* TODO: Wire to Formspree or backend API */}
    </motion.form>
  );
}
