"use client";

import { motion } from "framer-motion";
import BrandLogo from "@/components/BrandLogo";
import Ornament from "@/components/Ornament";
import {
  rewardLabel,
  rewardsCard,
  rewardsProgram,
  visitsAfterSignup,
} from "@/data/rewards";

/**
 * An illustrative punch card: the signup bonus shown as the first stamp, the
 * remaining visits open, and the reward at the end.
 *
 * It is a drawing, not an account. Nothing here reads a real balance — there
 * is no member data on this site at all — so the card carries a visible
 * "Example rewards card" label and `aria-hidden` on the decorative stamps,
 * with the state spelled out in text for screen readers instead.
 *
 * Drawn with layout and borders rather than a bitmap so it stays sharp at any
 * size, and reflows from a row of five to a wrapped grid on narrow screens.
 * The one animation is a short stagger handled by framer-motion, which
 * MotionProvider already runs with `reducedMotion="user"`, so it stops for
 * anyone who asks the OS to reduce motion.
 */

const stamps = Array.from(
  { length: rewardsProgram.visitsPerReward },
  (_, i) => ({
    position: i + 1,
    earned: i < rewardsProgram.signupBonusVisits,
  })
);

export default function RewardsCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`mx-auto w-full max-w-md border border-cream/20 bg-charcoal p-7 shadow-sm sm:p-9 ${className}`}
    >
      {/* Branding, as on the printed menus */}
      <div className="flex items-center justify-between gap-4">
        <BrandLogo size="footer" />
        <span className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-cream/45">
          {rewardsCard.exampleLabel}
        </span>
      </div>

      <div className="mt-7 border-t border-cream/15 pt-7 text-center">
        <Ornament className="mx-auto mb-4 h-5 w-auto text-gold" />
        <p className="eyebrow text-gold-light">{rewardsProgram.name}</p>
        <p className="mt-4 font-serif text-[1.5rem] leading-none text-cream">
          {rewardsProgram.visitsPerReward} Visits ={" "}
          <span className="tabular-nums">{rewardLabel}</span> Off
        </p>
      </div>

      {/*
        The stamps. Described once in text above the row so the state is not
        carried by the circles alone.
      */}
      <p className="sr-only">
        Example progress: {rewardsProgram.signupBonusVisits} of{" "}
        {rewardsProgram.visitsPerReward} visits earned, {visitsAfterSignup}{" "}
        remaining before a {rewardLabel} reward.
      </p>

      <ul
        className="mt-8 flex list-none flex-wrap items-center justify-center gap-3 sm:gap-4"
        aria-hidden
      >
        {stamps.map((stamp, idx) => (
          <motion.li
            key={stamp.position}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: idx * 0.07 }}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-sans text-sm tabular-nums sm:h-14 sm:w-14 ${
              stamp.earned
                ? "border-cream bg-gold text-charcoal"
                : "border-dashed border-cream/35 text-cream/40"
            }`}
          >
            {stamp.earned ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            ) : (
              stamp.position
            )}
          </motion.li>
        ))}

        {/* The reward at the end of the row */}
        <motion.li
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.3,
            delay: rewardsProgram.visitsPerReward * 0.07,
          }}
          className="flex h-12 shrink-0 items-center justify-center border border-cream bg-charcoal px-4 font-sans text-sm font-semibold tabular-nums tracking-[0.04em] text-cream sm:h-14 sm:px-5"
        >
          {rewardLabel} OFF
        </motion.li>
      </ul>

      <p className="mt-7 border-t border-cream/15 pt-6 text-center font-sans text-[0.8125rem] leading-relaxed text-cream/60">
        {rewardsProgram.signupBonusVisits} bonus visit credited at signup ·{" "}
        {visitsAfterSignup} to go
      </p>
    </div>
  );
}
