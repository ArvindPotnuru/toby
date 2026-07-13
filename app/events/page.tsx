"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/seo-config";
import Ornament from "@/components/Ornament";

const offerings = [
  {
    title: "Private Dining",
    description:
      "Host an intimate dinner party or celebration in our private dining space. Perfect for birthdays, anniversaries, and special milestones.",
  },
  {
    title: "Corporate Events",
    description:
      "Impress your team or clients with a curated Italian-American fusion experience — pasta, seafood, lamb rack platters, and bar packages tailored to your group.",
  },
  {
    title: "Catering",
    description:
      `Bring the flavors of ${siteConfig.name} to your event. Our catering menu highlights crowd favorites, prepared fresh and delivered to your venue.`,
  },
  {
    title: "Special Celebrations",
    description:
      "From engagement parties to holiday gatherings, we work with you to create a bespoke dining experience that your guests will remember.",
  },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 text-center mb-20"
      >
        <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-gold mb-6">
          Events & Private Dining
        </h1>
        <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
          Make your next gathering unforgettable. Whether it&apos;s an intimate
          dinner or a grand celebration, we bring the warmth and flavor of
          Italian-American fusion to every occasion.
        </p>
      </motion.div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {offerings.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-xl border border-cream/10 bg-charcoal-light p-8 hover:border-gold/30 transition-colors"
            >
              <h3 className="font-serif text-xl text-gold mb-4">
                {item.title}
              </h3>
              <p className="text-cream/70 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-cream/80 text-lg mb-8 max-w-xl mx-auto">
            Interested in hosting your event with us? Reach out and our team
            will work with you to plan every detail.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-md bg-gold px-8 py-3 font-medium text-charcoal transition-colors hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal"
          >
            Contact Us for Events
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
