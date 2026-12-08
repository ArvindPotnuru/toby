"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { lunchSpecial, lunchSpecialPrice } from "@/data/lunch-special";
import MenuSwitch from "@/components/MenuSwitch";
import Ornament from "@/components/Ornament";

export default function LunchSpecialPage() {
  return (
    <div className="min-h-screen pt-28 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <Ornament className="mx-auto mb-7 h-7 w-auto text-gold" />
        <h1 className="heading-xl text-gold">Lunch Special</h1>

        <p className="mt-6 font-serif text-[2.5rem] leading-none text-cream tabular-nums md:text-[3rem]">
          {lunchSpecialPrice}
        </p>
        <p className="lede mt-4 text-cream/80">{lunchSpecial.offer}</p>

        {/*
          Days, hours and the dine-in condition as real text rather than
          badges, so none of it depends on colour or styling to be read.
        */}
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="font-sans text-xs uppercase tracking-[0.18em] text-gold-light">
              Available
            </dt>
            <dd className="mt-2 text-cream/85">
              <span className="block">{lunchSpecial.availability.days}</span>
              <span className="block tabular-nums">
                {lunchSpecial.availability.hours}
              </span>
            </dd>
          </div>
          <div>
            <dt className="font-sans text-xs uppercase tracking-[0.18em] text-gold-light">
              How to Order
            </dt>
            <dd className="mt-2 text-cream/85">
              <span className="block">{lunchSpecial.dineInOnly}</span>
              <span className="block text-sm text-cream/60">
                Not available for takeout or online ordering.
              </span>
            </dd>
          </div>
        </dl>

        <MenuSwitch active="lunch-special" />
      </motion.div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="mt-16 space-y-16 md:space-y-20">
          {lunchSpecial.courses.map((course) => (
            <motion.section
              key={course.id}
              id={course.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-36 border-t border-cream/15 pt-10 md:scroll-mt-40"
            >
              <h2 className="font-serif text-[1.75rem] font-normal uppercase tracking-[0.16em] text-gold md:text-[2rem]">
                {course.title}
              </h2>

              {course.included && (
                <p className="mt-3 font-sans text-[0.8125rem] uppercase tracking-[0.16em] text-gold-light">
                  {course.included}
                </p>
              )}

              {course.notes?.map((note) => (
                <p
                  key={note}
                  className="mt-2 text-[0.9375rem] leading-relaxed text-cream/65 md:text-base"
                >
                  {note}
                </p>
              ))}

              {/*
                No prices against the options: the two picks are priced
                together in the heading above. The one exception is a
                surcharge, printed against the entry it applies to and read
                out as "additional" so it cannot be mistaken for the price of
                the dish.
              */}
              <ul className="mt-7 grid list-none gap-x-16 gap-y-4 lg:grid-cols-2">
                {course.options.map((option) => (
                  <li key={option.name} className="break-inside-avoid">
                    <span className="font-sans text-[1.0625rem] font-semibold leading-snug tracking-[0.01em] text-cream md:text-lg">
                      {option.name}
                    </span>
                    {option.surcharge !== undefined && (
                      <span className="ml-2 font-sans text-[0.9375rem] tabular-nums text-gold-light">
                        <span className="sr-only">additional </span>+$
                        {option.surcharge}
                      </span>
                    )}
                    {option.note && (
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-cream/65">
                        {option.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </div>

        <div className="mt-20 border-t border-cream/15 pt-9 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-cream/70">
            Pick any two — if one of them is a sandwich, the fries come with it.
            Served {lunchSpecial.availability.days.toLowerCase()},{" "}
            {lunchSpecial.availability.hours}. {lunchSpecial.dineInOnly}.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-block rounded-none border border-cream px-9 py-4 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-cream transition-colors duration-300 hover:bg-cream hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          >
            Visit Us for Lunch
          </Link>
        </div>
      </div>
    </div>
  );
}
