"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Ornament from "@/components/Ornament";
import {
  CheckRewardsButton,
  JoinRewardsButton,
  LearnMoreLink,
} from "@/components/RewardsButtons";
import RewardsIcon from "@/components/RewardsIcons";
import { rewardsBenefitList, rewardsHome } from "@/data/rewards";

/**
 * The rewards block on the home page: photograph on one side, the offer on the
 * other, following the split the Chef Spotlight section already uses.
 *
 * The two figures the programme turns on — the visit count and the money off —
 * are set in the display serif at hero scale, so the offer is readable before
 * any of the surrounding copy. Everything else stays in the page's existing
 * type and spacing rhythm.
 */
export default function HomeRewardsSection() {
  return (
    <section
      aria-labelledby="home-rewards-heading"
      className="border-t border-cream/10 bg-charcoal-light py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/*
          The interior photograph — guests at the bar is the right register for
          a programme about coming back. Ordered second on mobile so the offer
          is the first thing read on a phone.
        */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="order-2 overflow-hidden border border-cream/10 bg-charcoal lg:order-1"
        >
          <Image
            src="/images/toby-interior-hero.jpg"
            alt="The dining room and bar at Toby Grill and Bar, set for service"
            width={1024}
            height={768}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 576px"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="order-1 lg:order-2"
        >
          <Ornament className="mb-6 h-6 w-auto text-gold" />
          <p className="eyebrow text-gold-light">{rewardsHome.label}</p>
          <h2
            id="home-rewards-heading"
            className="heading-lg mt-5 text-cream"
          >
            {rewardsHome.heading}
          </h2>

          <p className="mt-5 font-serif text-[1.5rem] leading-tight text-cream md:text-[1.75rem]">
            {rewardsHome.tagline}
          </p>

          <p className="lede mt-6 text-cream/75">{rewardsHome.description}</p>

          {/*
            The three benefits as compact rows rather than a row of cards: in
            half a column at desktop, three side-by-side cards would be about
            165px each, too narrow for the birthday line. The rewards page
            gives the same three the full-width card treatment.
          */}
          <ul className="mt-8 list-none divide-y divide-cream/15 border-y border-cream/15">
            {rewardsBenefitList.map((benefit) => (
              <li key={benefit.id} className="flex items-start gap-4 py-5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/20 text-gold">
                  <RewardsIcon name={benefit.icon} size={20} />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[1.0625rem] font-semibold leading-snug tracking-[0.01em] text-cream">
                    {benefit.shortTitle}
                  </p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-cream/70">
                    {benefit.shortDescription}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <JoinRewardsButton placement="homepage_rewards" />
            <CheckRewardsButton placement="homepage_rewards" />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-cream/65">
            {rewardsHome.memberNote}{" "}
            <LearnMoreLink
              placement="homepage_rewards"
              label={rewardsHome.learnMore}
              className="underline underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
