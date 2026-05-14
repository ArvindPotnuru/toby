"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/seo-config";

const values = [
  {
    title: "Fresh Ingredients",
    description:
      "Seasonal produce, quality cheeses, and premium proteins to ensure every dish tastes vivid and true.",
    icon: "🌿",
  },
  {
    title: "House-Made & Scratch",
    description:
      "Sauces, stocks, and pasta made with patience — because shortcuts never made anyone's nonna proud.",
    icon: "✦",
  },
  {
    title: "Wood Fire & Grill",
    description:
      "We lean into flame and smoke for steaks, chops, and specialties that anchor the American side of our menu.",
    icon: "🔥",
  },
  {
    title: "Warm Hospitality",
    description:
      "From the moment you walk in, our team is dedicated to making every visit relaxed, generous, and memorable.",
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

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 text-center mb-20"
      >
        <h1 className="font-serif text-4xl md:text-5xl text-gold mb-6">
          Our Story
        </h1>
        <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
          A love letter to Italian-American kitchens — red-check nostalgia,
          Sunday gravy, and the energy of a modern neighborhood grill and bar.
        </p>
      </motion.div>

      {/* Restaurant Story */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-4xl px-6 mb-20"
      >
        <div className="rounded-xl border border-cream/10 bg-charcoal-light p-8 md:p-12">
          <h2 className="font-serif text-2xl md:text-3xl text-gold mb-6">
            The Vision
          </h2>
          {/* TODO: Replace with the real restaurant story from the owner */}
          <div className="space-y-5 text-cream/80 leading-relaxed">
            <p>
              {siteConfig.name} was born from a simple yet bold idea: celebrate
              the comforting flavors generations grew up on — crispy mozzarella,
              slow-simmered tomato sauces, and parm favorites — while firing up
              the grill for steaks and chops done the American way. Nestled in
              Succasunna, NJ, we&apos;re building a gathering place for both
              traditions.
            </p>
            <p>
              Our chef draws from classic trattoria technique and contemporary
              American grilling — fresh herbs, house-made pastas, and proteins
              cooked over flame — so every plate feels rooted and surprising at
              the same time.
            </p>
            <p>
              The result is Italian-American fusion you can share with the
              whole table: handmade pasta, wood-fired specialties, and bar
              pours that turn dinner into an occasion.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Values */}
      <section className="bg-charcoal-light py-20">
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
                className="rounded-xl border border-cream/10 bg-charcoal p-6 md:p-8"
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
        className="py-20"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="inline-flex rounded-full border border-gold/60 px-5 py-1.5 text-sm font-medium text-gold-light tracking-wider uppercase mb-6">
            Coming Spring 2026
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-gold mb-6">
            We&apos;re Getting Ready for You
          </h2>
          <p className="text-cream/80 text-lg leading-relaxed">
            Our team is hard at work preparing an extraordinary dining
            experience at {siteConfig.address.full}. From crafting the perfect
            ambiance to perfecting every recipe on our menu, every detail is
            being designed with you in mind. Stay tuned — something special is
            coming.
          </p>
        </div>
      </motion.section>
    </div>
  );
}
