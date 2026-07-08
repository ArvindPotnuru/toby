"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import { siteConfig } from "@/lib/seo-config";
import Ornament from "@/components/Ornament";

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function YelpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.16 12.73l-2.76-.77a.25.25 0 0 1-.13-.38l1.74-2.37a1.08 1.08 0 0 0-.5-1.7l-.14-.05a1.09 1.09 0 0 0-1.33.46l-1.52 2.53a.25.25 0 0 1-.4.04l-1.8-2.2A1.09 1.09 0 0 0 11.8 8l-.08.14a1.08 1.08 0 0 0 .2 1.37l2.15 1.9a.25.25 0 0 1-.04.41l-2.68 1.25a1.08 1.08 0 0 0-.33 1.72l.1.1a1.09 1.09 0 0 0 1.4.12l2.38-1.63a.25.25 0 0 1 .38.15l.66 2.8a1.08 1.08 0 0 0 1.59.68l.12-.08a1.09 1.09 0 0 0 .46-1.31L17.44 13a.25.25 0 0 1 .23-.34h2.87a1.08 1.08 0 0 0 1.04-1.35l-.04-.14a1.09 1.09 0 0 0-1.38-.44zM8.59 5.3L9.7 11.7a.25.25 0 0 1-.33.28L3.68 9.82a1.09 1.09 0 0 1-.55-1.61l2.53-3.68A1.09 1.09 0 0 1 7.3 4.2l1.02.57a.44.44 0 0 1 .27.53z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 text-center mb-14"
      >
        <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-gold mb-4">
          Get in Touch
        </h1>
        <p className="text-cream/70 max-w-xl mx-auto">
          We&apos;d love to hear from you. Send us a message and we&apos;ll get
          back to you as soon as possible.
        </p>
      </motion.div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="rounded-xl border border-cream/10 bg-charcoal-light p-8">
              <h2 className="font-serif text-xl text-cream mb-6">
                Location & Hours
              </h2>
              <div className="space-y-5 text-cream/80">
                <div>
                  <p className="text-gold-light font-medium text-sm uppercase tracking-wider mb-1">
                    Address
                  </p>
                  <p>{siteConfig.address.full}</p>
                </div>
                <div>
                  <p className="text-gold-light font-medium text-sm uppercase tracking-wider mb-1">
                    Hours
                  </p>
                  <p>{siteConfig.hours}</p>
                </div>
                <div>
                  <p className="text-gold-light font-medium text-sm uppercase tracking-wider mb-1">
                    Phone
                  </p>
                  <div className="flex flex-col">
                    {siteConfig.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="hover:text-gold-light transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-gold-light font-medium text-sm uppercase tracking-wider mb-3">
                  Follow Us
                </p>
                <div className="flex gap-4">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-cream/80 hover:text-gold-light transition-colors"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="text-cream/80 hover:text-gold-light transition-colors"
                  >
                    <FacebookIcon />
                  </a>
                  <a
                    href={siteConfig.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="text-cream/80 hover:text-gold-light transition-colors"
                  >
                    <TikTokIcon />
                  </a>
                  <a href="#" aria-label="Yelp" className="text-cream/80 hover:text-gold-light transition-colors">
                    <YelpIcon />
                  </a>
                </div>
              </div>
            </div>

            <MapEmbed />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
