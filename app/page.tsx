"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import NewsletterSignup from "@/components/NewsletterSignup";
import MapEmbed from "@/components/MapEmbed";
import Ornament from "@/components/Ornament";
import RestaurantExterior from "@/components/RestaurantExterior";
import { OrderOnlinePrompt } from "@/components/OrderOnlineButton";
import { siteConfig, MENU_COMING_SOON } from "@/lib/seo-config";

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
  "Welcoming guests to a neighborhood sports bar with home-style cooking",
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
        className="py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Ornament className="mx-auto mb-7 h-7 w-auto text-gold" />
            <h2 className="heading-lg text-gold">
              Visit Toby Grill &amp; Bar
            </h2>
            <p className="lede mt-6 text-cream/75">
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
        className="border-t border-cream/10 py-24 text-center md:py-32"
      >
        <div className="mx-auto max-w-3xl px-6">
          <Ornament className="mx-auto mb-7 h-7 w-auto text-gold" />
          <h2 className="heading-lg text-gold">
            Little Italy Meets the Neighborhood Grill
          </h2>
          <p className="lede mx-auto mt-7 max-w-2xl text-cream/75">
            Experience Italian-American fusion in a lively grill-and-bar setting.
            At {siteConfig.name}, pasta classics, grilled salmon, lamb rack, and
            house-made dishes share the menu with burgers, rice bowls, and a
            welcoming room built for date nights, family dinners, and
            celebrations.
          </p>
        </div>
      </motion.section>

      {/* Our Story */}
      <section className="bg-charcoal-light py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="heading-lg text-gold">Our Story</h2>
          </motion.div>

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-6 text-lg leading-[1.85] text-cream/75"
          >
            <p>
              {siteConfig.name} is the next chapter from Chef Mahendra Singh,
              a familiar name to diners across Morris County. After more than
              40 years in hospitality and two decades welcoming guests at
              Cinnamon in Morris Plains, Chef Mahendra now welcomes guests to
              his new neighborhood grill and sports bar, built around the warmth,
              consistency, and personal care his guests know well.
            </p>
            <p>
              This is not just another restaurant. It is Chef
              Mahendra&apos;s return to the dining room: a place where longtime
              customers can reconnect, new guests can discover his cooking, and
              families can gather for home-style food, familiar hospitality, and
              a lively bar atmosphere.
            </p>
            <p>
              The menu brings together Italian-American favorites, grilled
              salmon, lamb rack, rice bowls, seafood appetizers, and comfort
              dishes designed for the whole table. Chef Mahendra and the team
              are excited to welcome the community with the same warmth and
              hospitality that made him a local favorite.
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
        className="py-24 md:py-32"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="overflow-hidden border border-cream/10 bg-charcoal-light">
            <Image
              src="/images/chef-mahendra-singh.png"
              alt="Chef Mahendra Singh"
              width={1024}
              height={578}
              sizes="(max-width: 1024px) 100vw, 500px"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="eyebrow text-gold-light">Chef &amp; Owner</p>
            <h2 className="heading-lg mt-6 text-gold">
              Mahendra Singh Is Back
            </h2>
            <p className="mt-7 text-lg leading-[1.85] text-cream/75">
              For many Morris County guests, Chef Mahendra is more than a chef.
              He is the person who remembered their families, their favorite
              dishes, and the way a good meal can turn into a tradition. Toby
              Grill and Bar brings that spirit into a fresh new setting.
            </p>
            <p className="mt-5 text-lg leading-[1.85] text-cream/65">
              Local coverage has traced his path from Jaipur and five-star hotel
              training to Philadelphia, New York City, Pittsburgh, Edison, and
              finally Morris Plains, where he became known as the chef-owner who
              built Cinnamon into a local favorite.
            </p>
            <Link
              href="/about"
              className="mt-9 inline-block rounded-none border border-cream px-8 py-3.5 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-cream transition-colors duration-300 hover:bg-cream hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              Read Mahendra&apos;s Story
            </Link>
          </div>

          <div className="grid gap-px border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:col-span-2">
            {chefHighlights.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-charcoal p-7"
              >
                <p className="leading-relaxed text-cream/75">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* What We Stand For */}
      <section className="border-t border-cream/10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <h2 className="heading-lg text-gold">What We Stand For</h2>
          </motion.div>

          <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-14 sm:gap-y-12">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border-t border-cream/15 pt-7"
              >
                <h3 className="heading-sm text-cream">{value.title}</h3>
                <p className="mt-4 leading-[1.8] text-cream/70">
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
        className="bg-charcoal-light py-24 md:py-32"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-gold-light">Menu</p>
            <h2 className="heading-lg mt-6 text-gold">
              From the Grill to the Table
            </h2>

            {MENU_COMING_SOON ? (
              <>
                <p className="lede mt-6 text-cream/75">
                  Our menu is being reworked, and the new one will be posted
                  here shortly. Call us in the meantime and we&apos;ll talk you
                  through what we&apos;re serving today.
                </p>
                <p className="eyebrow mt-10 text-gold">Coming Soon</p>
                <div className="mt-7 flex flex-col items-center justify-center gap-x-8 gap-y-2 sm:flex-row">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="heading-sm text-gold transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-light"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <p className="lede mt-6 text-cream/75">
                A menu built from the owner&apos;s notes: soups, salads, seafood
                appetizers, pasta classics, lamb rack, rice bowls, burgers,
                pizza, drinks, and desserts.
              </p>
            )}
          </div>

          {!MENU_COMING_SOON && (
            <>
              <div className="mt-14 grid gap-px border border-cream/10 bg-cream/10 sm:grid-cols-2">
                {menuHighlights.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="bg-charcoal-light p-7 leading-relaxed text-cream/75"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>

              <div className="mt-14 text-center">
                <Link
                  href="/menu"
                  className="inline-block rounded-none bg-cream px-10 py-4 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-charcoal transition-colors duration-300 hover:bg-warm-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-light"
                >
                  View Full Menu
                </Link>
              </div>
            </>
          )}
        </div>
      </motion.section>

      {/*
        Now Open — a dark photographic band that echoes the hero, so the page
        returns to the photography once before settling into the practical
        details below.
      */}
      <section className="relative overflow-hidden bg-[#0a0806] py-28 md:py-36">
        <Image
          src="/images/toby-front-2.jpg"
          alt="Toby Grill and Bar at night with its sign lit above the dining room windows"
          fill
          sizes="100vw"
          // Biased low so the text sits over the dark entrance and windows
          // rather than across the illuminated sign lettering.
          className="object-cover object-[center_72%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a0806]/82 via-[#0a0806]/74 to-[#0a0806]/88"
          aria-hidden
        />
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative mx-auto max-w-2xl px-6 text-center"
        >
          <p className="eyebrow text-white/70">Now Open</p>
          <h2 className="heading-lg mt-6 text-white">
            We&apos;re Open — Come Join Us
          </h2>
          <p className="lede mt-7 text-white/80">
            Toby Grill and Bar is now open in Succasunna! Join us for
            Italian-American favorites, fresh seafood, lamb, burgers,
            handcrafted drinks, and warm hospitality. We look forward to
            welcoming you.
          </p>
        </motion.div>
      </section>

      {/* Find Us */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <h2 className="heading-lg text-gold">Find Us</h2>
          </motion.div>

          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="heading-sm text-cream">Hours &amp; Location</h3>
              <div className="mt-7 space-y-6 text-cream/80">
                <div>
                  <p className="eyebrow mb-2 text-gold-light">Address</p>
                  <p>{siteConfig.address.full}</p>
                </div>
                <div>
                  <p className="eyebrow mb-2 text-gold-light">Hours</p>
                  <p>{siteConfig.hours}</p>
                </div>
                <div>
                  <p className="eyebrow mb-2 text-gold-light">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="transition-colors hover:text-gold-light"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <OrderOnlinePrompt className="mt-8" />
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
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl px-6">
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
