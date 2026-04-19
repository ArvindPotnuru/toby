"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/seo-config";

const values = [
  {
    title: "Fresh Ingredients",
    description:
      "We source the finest seasonal produce and premium proteins to ensure every dish bursts with natural flavor.",
    icon: "🌿",
  },
  {
    title: "Authentic Spices",
    description:
      "Our carefully curated spice blends are sourced directly from India, delivering genuine depth and complexity.",
    icon: "✦",
  },
  {
    title: "Modern Techniques",
    description:
      "We honor tradition while embracing innovation — blending classic Indian methods with contemporary culinary artistry.",
    icon: "🔥",
  },
  {
    title: "Warm Hospitality",
    description:
      "From the moment you walk in, our team is dedicated to making every visit a welcoming, memorable experience.",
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
          A new chapter in Indian dining — where centuries of culinary tradition
          meet the vibrant energy of a modern grill and bar.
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
              Cinnamon Grill and Bar was born from a simple yet bold idea: to
              reimagine Indian cuisine for the modern palate without losing the
              soul of its rich culinary heritage. Nestled in Succasunna, NJ, we
              bring the warmth and complexity of Indian spices to a contemporary
              grill and bar experience.
            </p>
            <p>
              Our chef brings years of experience from renowned kitchens,
              combining a deep respect for traditional recipes with a fearless
              approach to innovation. From the intense heat of our clay tandoor
              oven to the delicate art of spice blending, every detail is
              crafted to create dishes that surprise and delight.
            </p>
            <p>
              The result is a menu that celebrates the best of Indian fusion
              cuisine — tender tandoori meats, richly spiced curries, and
              creative interpretations of beloved classics — all served in an
              atmosphere that feels like the perfect night out.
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
            experience at {siteConfig.address.full}. From crafting the
            perfect ambiance to perfecting every recipe on our menu, every detail
            is being designed with you in mind. Stay tuned — something special is
            coming.
          </p>
        </div>
      </motion.section>
    </div>
  );
}
