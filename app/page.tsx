"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import NewsletterSignup from "@/components/NewsletterSignup";
import MapEmbed from "@/components/MapEmbed";
import { siteConfig } from "@/lib/seo-config";

const featuredDishes = [
  {
    name: "Raan A Nawab",
    price: "$32.00",
    description:
      "Leg of lamb delicately marinated in rum, cinnamon & aromatic spices, slow roasted",
  },
  {
    name: "Mixed Grill",
    price: "$35 / $50",
    description:
      "A grand selection of our finest tandoor-cooked meats and kebabs (Small / Large)",
  },
  {
    name: "Chicken Makhani",
    price: "$20.00",
    description:
      "Tender morsels of chicken roasted in the clay oven and tossed in a rich creamy spiced tomato sauce",
  },
  {
    name: "Grilled Salmon Tandoori",
    price: "$24.00",
    description:
      "Sweet fillet of salmon spiced and flavored with special sauces, cooked in the tandoor",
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

      {/* About Teaser */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center"
      >
        <h2 className="font-serif text-3xl md:text-4xl text-gold mb-6">
          Where Tradition Meets Innovation
        </h2>
        <p className="text-cream/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          Experience the art of Indian fusion cuisine in a contemporary grill and
          bar setting. At Cinnamon Grill and Bar, we blend authentic spices and
          time-honored techniques with modern culinary creativity — delivering bold
          flavors in an atmosphere that&apos;s elegant, warm, and unforgettable.
        </p>
      </motion.section>

      {/* Featured Dishes */}
      <section className="bg-charcoal-light py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl text-gold text-center mb-14"
          >
            Signature Selections
          </motion.h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDishes.map((dish, idx) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group rounded-xl border border-cream/10 bg-charcoal p-6 transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-burgundy/10"
              >
                {/* TODO: Replace with actual dish photography */}
                <div className="mb-4 h-40 w-full overflow-hidden rounded-lg bg-gradient-to-br from-burgundy/30 to-charcoal-light flex items-center justify-center">
                  <span className="font-serif text-cream/30 text-4xl">✦</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-serif text-lg text-cream group-hover:text-gold-light transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-gold text-sm font-medium shrink-0">
                    {dish.price}
                  </span>
                </div>
                <p className="text-cream/70 text-sm leading-relaxed">
                  {dish.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl text-gold text-center mb-14"
          >
            Visit Us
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
