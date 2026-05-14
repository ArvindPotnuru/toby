"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import NewsletterSignup from "@/components/NewsletterSignup";
import MapEmbed from "@/components/MapEmbed";
import { siteConfig } from "@/lib/seo-config";

const values = [
  {
    title: "Fresh Ingredients",
    description:
      "Seasonal produce, quality cheeses, and premium proteins — the backbone of honest Italian-American cooking.",
    icon: "🌿",
  },
  {
    title: "House-Made & Scratch",
    description:
      "Slow-simmered sauces, hand-cut pasta, and bakery focaccia — we put craftsmanship on every plate.",
    icon: "✦",
  },
  {
    title: "Wood Fire & Grill",
    description:
      "Steaks, chops, and signature entrées kissed by flame — bold flavors rooted in the American grill tradition.",
    icon: "🔥",
  },
  {
    title: "Warm Hospitality",
    description:
      "From the bar to the dining room, we treat guests like family — relaxed, attentive, and genuine.",
    icon: "🤝",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Home() {
  return (
    <>
      <Hero />

      {/* About — The Vision */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center"
      >
        <h2 className="font-serif text-3xl md:text-4xl text-gold mb-6">
          Little Italy Meets the Neighborhood Grill
        </h2>
        <p className="text-cream/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          Experience Italian-American fusion in a lively grill-and-bar setting.
          At {siteConfig.name}, red-sauce classics, artisan pasta, and
          flame-fired mains share the menu with craft cocktails and a welcoming
          room built for date nights, family dinners, and celebrations.
        </p>
      </motion.section>

      {/* Our Story */}
      <section className="bg-charcoal-light py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl text-gold text-center mb-10"
          >
            Our Story
          </motion.h2>

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-5 text-cream/80 text-lg leading-relaxed"
          >
            {/* TODO: Replace with the real restaurant story from the owner */}
            <p>
              {siteConfig.name} was born from a simple idea: honor the soul of
              Italian-American cooking — Sunday gravy, crispy cutlets, al dente
              pasta — while embracing the bold, smoky flavors of an American
              grill and bar. In Succasunna, NJ, we&apos;re creating a place that
              feels both nostalgic and new.
            </p>
            <p>
              Our kitchen celebrates technique you can taste: long-simmered
              stocks, house-made dressings, and proteins cooked over open flame.
              Whether you&apos;re here for rigatoni alla vodka, a dry-aged steak,
              or our chef&apos;s weekly fusion special, every dish is meant to
              be shared, savored, and paired with something great from the bar.
            </p>
            <p>
              The result is a menu that bridges two beloved traditions — hearty
              Italian-American favorites and contemporary grill classics —
              served with hospitality that makes you want to stay for one more
              round.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Stand For */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl text-gold text-center mb-14"
          >
            What We Stand For
          </motion.h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-xl border border-cream/10 bg-charcoal-light p-6 md:p-8"
              >
                <span className="text-3xl mb-4 block" aria-hidden>
                  {value.icon}
                </span>
                <h3 className="font-serif text-xl text-cream mb-3">
                  {value.title}
                </h3>
                <p className="text-cream/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="bg-charcoal-light py-20 md:py-28"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="inline-flex rounded-full border border-gold/60 px-5 py-1.5 text-sm font-medium text-gold-light tracking-[0.3em] uppercase mb-6">
            Coming Soon
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-gold mb-6">
            We&apos;re Getting Ready for You
          </h2>
          <p className="text-cream/80 text-lg leading-relaxed">
            Our team is hard at work preparing an extraordinary dining
            experience at {siteConfig.address.full}. From crafting the perfect
            ambiance to perfecting every recipe on our menu, every detail is
            being designed with you in mind. Stay tuned — something special is
            coming Spring 2026.
          </p>
        </div>
      </motion.section>

      {/* Find Us */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl text-gold text-center mb-14"
          >
            Find Us
          </motion.h2>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-cream/10 bg-charcoal-light p-8"
            >
              <h3 className="font-serif text-xl text-cream mb-6">
                Hours & Location
              </h3>
              <div className="space-y-4 text-cream/80">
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
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <MapEmbed />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-3xl px-6">
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
