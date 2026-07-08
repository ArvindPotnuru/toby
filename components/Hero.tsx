"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/seo-config";
import Ornament from "@/components/Ornament";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.16, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-charcoal px-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center"
      >
        <motion.p
          variants={itemVariants}
          className="mb-8 font-sans text-[0.7rem] uppercase tracking-[0.5em] text-cream/60"
        >
          Coming Soon
        </motion.p>

        <motion.div variants={itemVariants} className="w-full max-w-md">
          <div className="flex items-center justify-center gap-4">
            <span className="h-0.5 flex-1 rounded-full bg-cream" aria-hidden />
            <Ornament className="h-9 w-auto shrink-0 text-cream" />
            <span className="h-0.5 flex-1 rounded-full bg-cream" aria-hidden />
          </div>
          <p className="mt-5 font-serif text-6xl font-bold tracking-tight text-cream md:text-7xl">
            Toby
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-0.5 w-10 rounded-full bg-cream" aria-hidden />
            <p className="font-serif text-lg font-semibold tracking-[0.04em] text-cream md:text-xl">
              Grill and Bar
            </p>
            <span className="h-0.5 w-10 rounded-full bg-cream" aria-hidden />
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-6 flex items-center justify-center gap-4"
        >
          <span className="h-px w-10 bg-cream/30" aria-hidden />
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-cream/70">
            {siteConfig.cuisine}
          </p>
          <span className="h-px w-10 bg-cream/30" aria-hidden />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-4 font-serif text-2xl italic text-cream md:text-3xl"
        >
          Opening Summer 2026
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="mt-3 font-sans text-sm text-cream/70"
        >
          {siteConfig.address.city}, {siteConfig.address.state}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            href="/menu"
            className="w-full rounded-none bg-cream px-8 py-3 text-center font-sans text-xs uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-warm-brown sm:w-auto"
          >
            View the Menu
          </Link>
          <Link
            href="/contact"
            className="w-full rounded-none border border-cream px-8 py-3 text-center font-sans text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cream hover:text-charcoal sm:w-auto"
          >
            Find Us
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <motion.svg
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-6 w-6 text-cream/40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </motion.svg>
      </motion.div>
    </section>
  );
}
