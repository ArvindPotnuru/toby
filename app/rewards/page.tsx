"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Ornament from "@/components/Ornament";
import Accordion, { type AccordionItem } from "@/components/Accordion";
import RewardsCard from "@/components/RewardsCard";
import RewardsIcon from "@/components/RewardsIcons";
import {
  CheckRewardsButton,
  CheckRewardsLink,
  JoinRewardsButton,
  JoinRewardsLink,
} from "@/components/RewardsButtons";
import {
  rewardsBenefitList,
  rewardsBenefits,
  rewardsCard,
  rewardsClosing,
  rewardsFaq,
  rewardsHero,
  rewardsSteps,
} from "@/data/rewards";
import { trackRewardsEvent } from "@/lib/analytics";

export default function RewardsPage() {
  /*
   * A custom event marking that the rewards page was reached. It is not a
   * second page_view: GA4's enhanced measurement already counts the page view
   * itself from the History change, and nothing here sends another.
   *
   * The ref guard is not ceremony. React runs effects twice per mount under
   * Strict Mode in development, which sent this event twice on every visit;
   * production builds do not, but guarding means what is measured in
   * development matches what ships.
   */
  const pageViewSent = useRef(false);

  useEffect(() => {
    if (pageViewSent.current) return;
    pageViewSent.current = true;
    trackRewardsEvent("rewards_page_view", "rewards_hero");
  }, []);

  const faqItems: AccordionItem[] = rewardsFaq.items.map((item) => ({
    question: item.question,
    answer: (
      <>
        <p>{item.answer}</p>
        {item.link === "toast-signup" && (
          <p className="mt-3">
            <JoinRewardsLink placement="rewards_faq" />
          </p>
        )}
        {item.link === "toast-lookup" && (
          <p className="mt-3">
            <CheckRewardsLink placement="rewards_faq" />
          </p>
        )}
        {item.link === "contact" && (
          <p className="mt-3">
            <Link
              href="/contact"
              className="underline underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Contact Us
            </Link>
          </p>
        )}
      </>
    ),
  }));

  return (
    <div className="min-h-screen">
      {/* SECTION A — Hero */}
      <section className="pt-28 pb-20 md:pb-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Ornament className="mb-6 h-7 w-auto text-gold" />
            <p className="eyebrow text-gold-light">{rewardsHero.label}</p>
            <h1 className="heading-xl mt-5 text-gold">
              {rewardsHero.heading.map((line, idx) => (
                <span key={line} className="block">
                  {line}
                  {idx === 0 && <span className="sr-only"> </span>}
                </span>
              ))}
            </h1>
            <p className="lede mt-7 text-cream/75">
              {rewardsHero.description}
            </p>

            <p className="mt-8 font-serif text-[1.875rem] leading-tight text-cream md:text-[2.25rem]">
              {rewardsHero.promo}
            </p>
            <p className="mt-3 font-sans text-[0.9375rem] leading-relaxed text-cream/70">
              {rewardsHero.incentive}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <JoinRewardsButton placement="rewards_hero" />
              <CheckRewardsButton placement="rewards_hero" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="overflow-hidden border border-cream/10 bg-charcoal-light"
          >
            <Image
              src="/images/toby-front-1.jpg"
              alt="The Toby Grill and Bar storefront on Route 10 East in Succasunna, New Jersey"
              width={1024}
              height={768}
              priority
              sizes="(max-width: 1024px) 100vw, 544px"
              className="h-full w-full object-cover object-[center_45%]"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION B — How it works */}
      <section
        aria-labelledby="rewards-steps-heading"
        className="border-t border-cream/10 bg-charcoal-light py-24 md:py-32"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="rewards-steps-heading" className="heading-lg text-gold">
              {rewardsSteps.heading}
            </h2>
            <p className="lede mt-5 text-cream/70">{rewardsSteps.support}</p>
          </div>

          <ol className="mt-14 grid list-none gap-6 md:grid-cols-3">
            {rewardsSteps.steps.map((step, idx) => (
              <motion.li
                key={step.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="border border-cream/10 bg-charcoal p-8 text-center"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-cream/20 text-gold">
                  <RewardsIcon
                    name={step.id as "join" | "earn" | "redeem"}
                    size={28}
                  />
                </span>
                <p className="mt-6 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-gold-light">
                  Step {idx + 1}
                </p>
                <h3 className="heading-sm mt-3 text-cream">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-cream/70">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION C — Example card */}
      <section
        aria-labelledby="rewards-card-heading"
        className="border-t border-cream/10 py-24 md:py-32"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <RewardsCard />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 id="rewards-card-heading" className="heading-lg text-gold">
              {rewardsCard.heading}
            </h2>
            <p className="lede mt-6 text-cream/75">
              {rewardsCard.description}
            </p>

            {/*
              The card above counts visits only. The birthday treat is a
              separate benefit, so it is stated apart from that progress rather
              than folded into it.
            */}
            <p className="mt-6 border-l-2 border-gold bg-charcoal-light px-5 py-4 text-[0.9375rem] leading-relaxed text-cream/75">
              {rewardsCard.birthdayAside}
            </p>

            <div className="mt-9">
              <JoinRewardsButton
                placement="rewards_card"
                label={rewardsCard.cta}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION D — Benefits */}
      <section
        aria-labelledby="rewards-benefits-heading"
        className="border-t border-cream/10 bg-charcoal-light py-24 md:py-32"
      >
        <div className="mx-auto max-w-5xl px-6">
          <h2
            id="rewards-benefits-heading"
            className="heading-lg text-center text-gold"
          >
            {rewardsBenefits.heading}
          </h2>

          <p className="lede mx-auto mt-5 max-w-2xl text-center text-cream/70">
            {rewardsBenefits.description}
          </p>

          {/*
            Three equally weighted cards: one column on phones, two on tablets
            with the third spanning both, three across from lg. `items-stretch`
            and `h-full` keep them level whatever the copy length.
          */}
          <ul className="mt-14 grid list-none items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rewardsBenefitList.map((benefit, idx) => (
              <motion.li
                key={benefit.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={
                  idx === 2
                    ? "sm:col-span-2 lg:col-span-1"
                    : undefined
                }
              >
                <div className="flex h-full flex-col border border-cream/15 bg-charcoal p-8 text-center transition-colors duration-300 hover:border-gold/40">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-cream/20 text-gold">
                    <RewardsIcon name={benefit.icon} size={28} />
                  </span>
                  <p className="mt-6 font-serif text-[1.75rem] leading-none tabular-nums text-cream md:text-[2rem]">
                    {benefit.highlight}
                  </p>
                  <h3 className="heading-sm mt-4 text-gold">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-cream/70">
                    {benefit.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION E — FAQ */}
      <section
        aria-labelledby="rewards-faq-heading"
        className="border-t border-cream/10 py-24 md:py-32"
      >
        <div className="mx-auto max-w-3xl px-6">
          <h2
            id="rewards-faq-heading"
            className="heading-lg mb-12 text-center text-gold"
          >
            {rewardsFaq.heading}
          </h2>
          <Accordion items={faqItems} />
        </div>
      </section>

      {/* SECTION F — Closing call to action */}
      <section className="relative overflow-hidden bg-[#0a0806] py-28 md:py-36">
        <Image
          src="/images/toby-front-2.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover object-[center_72%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a0806]/85 via-[#0a0806]/78 to-[#0a0806]/90"
          aria-hidden
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-2xl px-6 text-center"
        >
          <h2 className="heading-lg text-white">{rewardsClosing.heading}</h2>
          {rewardsClosing.description.map((line) => (
            <p key={line} className="lede mt-6 text-white/80">
              {line}
            </p>
          ))}

          {/*
            Both calls to action, as buttons. On the dark band the filled black
            primary would disappear, so the pair take the light treatments the
            hero uses over photography — solid white for Join, outlined for
            Check My Rewards.
          */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <JoinRewardsButton
              placement="rewards_bottom_cta"
              variant="outline"
              className="border-white bg-white text-[#0a0806] hover:bg-white/85 hover:text-[#0a0806]"
            />
            <CheckRewardsButton
              placement="rewards_bottom_cta"
              variant="outline"
              className="border-white/70 text-white hover:bg-white hover:text-[#0a0806]"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
