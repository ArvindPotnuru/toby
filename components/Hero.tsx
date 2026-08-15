"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/seo-config";

/**
 * "Italian-American Fusion" would otherwise break after the hyphen, leaving a
 * dangling "Italian-" on the first line. Holding everything but the last word
 * together forces the intended two-line break without hard-coding the copy.
 */
const cuisineWords = siteConfig.cuisine.split(" ");
const cuisineLead = cuisineWords.slice(0, -1).join(" ");
const cuisineLastWord = cuisineWords[cuisineWords.length - 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#0a0806] px-6 py-28">
      {/*
        The photograph is 4:3. Portrait phones therefore crop horizontally only
        and wide desktops crop vertically only, so a single object-position
        serves both: centred horizontally keeps the bar and the booths in frame,
        and 45% vertically trims floor tile rather than the ceiling and screens.
      */}
      <Image
        src="/images/toby-interior-hero.jpg"
        alt="The dining room and bar at Toby Grill and Bar in Succasunna, New Jersey"
        fill
        priority
        quality={82}
        sizes="100vw"
        className="hero-photo object-cover object-[center_45%]"
      />

      <div className="hero-scrim absolute inset-0" aria-hidden />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center"
      >
        <motion.p
          variants={itemVariants}
          className="eyebrow text-white/75 hero-type-shadow"
        >
          Now Open
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="display-hero mt-7 text-white hero-type-shadow"
        >
          <span className="sr-only">{siteConfig.name} — </span>
          <span className="whitespace-nowrap">{cuisineLead}</span>{" "}
          {cuisineLastWord}
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="mt-8 flex items-center justify-center gap-5"
          aria-hidden
        >
          <span className="h-px w-12 bg-white/35" />
          <span className="h-1 w-1 rotate-45 bg-white/50" />
          <span className="h-px w-12 bg-white/35" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-8 max-w-xl font-sans text-base leading-relaxed text-white/85 hero-type-shadow sm:text-lg"
        >
          A neighborhood grill &amp; bar in {siteConfig.address.city}, New
          Jersey
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-11 flex w-full max-w-[17.5rem] flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
        >
          <Link
            href="/menu"
            className="w-full rounded-none bg-white/95 px-9 py-4 text-center font-sans text-[0.7rem] uppercase tracking-[0.28em] text-[#0a0806] transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0806] sm:w-auto"
          >
            View the Menu
          </Link>
          <Link
            href="/contact"
            className="w-full rounded-none border border-white/80 bg-white/8 px-9 py-4 text-center font-sans text-[0.7rem] uppercase tracking-[0.28em] text-white backdrop-blur-[2px] transition-colors duration-300 hover:border-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0806] sm:w-auto"
          >
            Find Us
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <motion.svg
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="h-5 w-5 text-white/55"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.25}
            d="M19 14l-7 7m0 0l-7-7"
          />
        </motion.svg>
      </motion.div>
    </section>
  );
}
