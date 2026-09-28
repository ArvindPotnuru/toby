"use client";

import { motion } from "framer-motion";
import CareersForm from "@/components/CareersForm";
import Ornament from "@/components/Ornament";
import { siteConfig } from "@/lib/seo-config";

export default function CareersPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-14 max-w-4xl px-6 text-center"
      >
        <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
        <h1 className="heading-xl mb-4 text-gold">Join the Toby Team</h1>
        <p className="mx-auto max-w-xl text-cream/70">
          Love great food, good company, and making people feel welcome?
          We&apos;d love to hear from you. Tell us a little about yourself and
          the role you&apos;re interested in.
        </p>
      </motion.div>

      <div className="mx-auto max-w-2xl px-6">
        <CareersForm />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-center text-sm leading-relaxed text-cream/60"
        >
          Prefer to reach us another way? Email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="underline transition-colors hover:text-gold-light"
          >
            {siteConfig.email}
          </a>{" "}
          or stop by {siteConfig.address.street} in {siteConfig.address.city}.
        </motion.p>
      </div>
    </div>
  );
}
