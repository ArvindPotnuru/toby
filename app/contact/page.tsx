"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import RestaurantExterior from "@/components/RestaurantExterior";
import { OrderOnlinePrompt } from "@/components/OrderOnlineButton";
import { siteConfig } from "@/lib/seo-config";
import Ornament from "@/components/Ornament";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YelpIcon,
} from "@/components/SocialIcons";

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
                <div>
                  <p className="text-gold-light font-medium text-sm uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {siteConfig.email}
                  </a>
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

            <OrderOnlinePrompt />

            <RestaurantExterior variant="location" />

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
