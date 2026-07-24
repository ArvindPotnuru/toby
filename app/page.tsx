"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import NewsletterSignup from "@/components/NewsletterSignup";
import MapEmbed from "@/components/MapEmbed";
import Ornament from "@/components/Ornament";
import RestaurantExterior from "@/components/RestaurantExterior";
import { OrderOnlinePrompt } from "@/components/OrderOnlineButton";
import { siteConfig } from "@/lib/seo-config";

const values = [
  {
    title: "Fresh Ingredients",
    description:
      "Seasonal produce, quality cheeses, and fresh seafood and lamb — the backbone of honest Italian-American cooking.",
    icon: "🌿",
  },
  {
    title: "House-Made & Scratch",
    description:
      "Slow-simmered sauces, house-made ravioli, and meatballs — we put craftsmanship on every plate.",
    icon: "✦",
  },
  {
    title: "Grill & Bar",
    description:
      "Lamb rack, seafood, and signature entrées — bold flavors rooted in the American grill tradition.",
    icon: "🔥",
  },
  {
    title: "Warm Hospitality",
    description:
      "From the bar to the dining room, we treat guests like family — relaxed, attentive, and genuine.",
    icon: "🤝",
  },
];

const menuHighlights = [
  "Tomato soup and garden-fresh salads",
  "Garlic shrimp, chicken wings, tacos, and fried shrimp baskets",
  "Lobster ravioli, shrimp scampi, grilled salmon, lamb rack, and lamb shank",
  "Chicken rice bowls, burgers, pizza, desserts, and drinks",
];

const chefHighlights = [
  "40+ years of hospitality and culinary leadership",
  "Former owner and guiding chef of Cinnamon in Morris Plains",
  "Known across Morris County for generous hospitality and loyal guests",
  "Opening a new neighborhood sports bar with home-style cooking",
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

      {/* Visit Toby Grill & Bar */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-3xl text-center mb-10">
            <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gold mb-5">
              Visit Toby Grill &amp; Bar
            </h2>
            <p className="text-cream/80 text-lg leading-relaxed">
              Find us along Route 10 East in Succasunna. Look for our sign and
              black awnings at {siteConfig.address.street}.
            </p>
          </div>
          <RestaurantExterior variant="wide" />
        </div>
      </motion.section>

      {/* About — The Vision */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center"
      >
        <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gold mb-6">
          Little Italy Meets the Neighborhood Grill
        </h2>
        <p className="text-cream/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          Experience Italian-American fusion in a lively grill-and-bar setting.
          At {siteConfig.name}, pasta classics, grilled salmon, lamb rack, and
          house-made dishes share the menu with burgers, rice bowls, and a
          welcoming room built for date nights, family dinners, and
          celebrations.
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
            <p>
              {siteConfig.name} is the next chapter from Chef Mahendra Singh,
              a familiar name to diners across Morris County. After more than
              40 years in hospitality and two decades welcoming guests at
              Cinnamon in Morris Plains, Chef Mahendra is opening a new
              neighborhood grill and sports bar built around the warmth,
              consistency, and personal care his guests know well.
            </p>
            <p>
              This is not just another restaurant opening. It is Chef
              Mahendra&apos;s return to the dining room: a place where longtime
              customers can reconnect, new guests can discover his cooking, and
              families can gather for home-style food, familiar hospitality, and
              a lively bar atmosphere.
            </p>
            <p>
              The menu brings together Italian-American favorites, grilled
              salmon, lamb rack, rice bowls, seafood appetizers, and comfort
              dishes designed for the whole table. As opening day gets closer, Chef
              Mahendra and the team are preparing to welcome the community back
              with the same heart that made him a local favorite.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Chef Spotlight */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="overflow-hidden rounded-2xl border border-gold/30 bg-charcoal-light">
            <img
              src="/images/chef-mahendra-singh.png"
              alt="Chef Mahendra Singh"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="rounded-2xl border border-gold/30 bg-charcoal-light p-8 md:p-10">
            <span className="inline-flex rounded-full border border-gold/60 px-4 py-1 text-xs font-medium text-gold-light tracking-[0.25em] uppercase mb-6">
              Chef & Owner
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-5">
              Mahendra Singh Is Back
            </h2>
            <p className="text-cream/80 leading-relaxed">
              For many Morris County guests, Chef Mahendra is more than a chef.
              He is the person who remembered their families, their favorite
              dishes, and the way a good meal can turn into a tradition. Toby
              Grill and Bar brings that spirit into a fresh new setting.
            </p>
            <p className="mt-4 text-cream/70 leading-relaxed">
              Local coverage has traced his path from Jaipur and five-star hotel
              training to Philadelphia, New York City, Pittsburgh, Edison, and
              finally Morris Plains, where he became known as the chef-owner who
              built Cinnamon into a local favorite.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-md bg-gold px-7 py-3 font-medium text-charcoal transition-colors hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal"
            >
              Read Mahendra&apos;s Story
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {chefHighlights.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-xl border border-cream/10 bg-charcoal-light p-6"
              >
                <p className="text-cream/80 leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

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

      {/* Menu Preview */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="bg-charcoal-light py-20 md:py-28"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="inline-flex rounded-full border border-gold/60 px-5 py-1.5 text-sm font-medium text-gold-light tracking-[0.3em] uppercase mb-6">
              Menu
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-6">
              From the Grill to the Table
            </h2>
            <p className="text-cream/80 text-lg leading-relaxed">
              A menu built from the owner&apos;s notes: soups, salads, seafood
              appetizers, pasta classics, lamb rack, rice bowls, burgers, pizza,
              drinks, and desserts.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {menuHighlights.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-xl border border-cream/10 bg-charcoal p-5 text-cream/80"
              >
                {item}
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-block rounded-md bg-gold px-8 py-3 font-medium text-charcoal transition-colors hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </motion.section>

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
            coming Summer 2026.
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
              <OrderOnlinePrompt className="mt-6" />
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
