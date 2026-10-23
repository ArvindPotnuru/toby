"use client";

import { motion } from "framer-motion";
import {
  happyHourDrinks,
  happyHourFood,
  happyHourNote,
  happyHourSchedule,
  type HappyHourItem,
} from "@/data/happy-hour";
import MenuSwitch from "@/components/MenuSwitch";
import Ornament from "@/components/Ornament";

/**
 * One row, matching the dotted-leader rows on the food menu so the two read
 * as the same document.
 */
function ItemRow({ item, index }: { item: HappyHourItem; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.04 }}
      className="break-inside-avoid"
    >
      <div className="flex items-baseline gap-3">
        <span className="font-sans text-[1.0625rem] font-semibold leading-snug tracking-[0.01em] text-cream md:text-lg">
          {item.name}
          {item.spicy && (
            <>
              {" "}
              <span aria-hidden className="text-base">
                🌶
              </span>
              <span className="sr-only">(spicy)</span>
            </>
          )}
        </span>
        <span
          className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-cream/25"
          aria-hidden
        />
        <span className="shrink-0 font-sans text-[1.0625rem] tabular-nums text-cream/90 md:text-lg">
          {item.priceLabel ?? `$${item.price}`}
        </span>
      </div>

      {item.description && (
        <p className="mt-2 max-w-prose text-[0.9375rem] leading-relaxed text-cream/65 md:text-base">
          {item.description}
        </p>
      )}

      {item.options?.map((line) => (
        <p
          key={line}
          className="mt-2 text-[0.9375rem] leading-relaxed text-cream/75"
        >
          {line}
        </p>
      ))}

      {item.callout && (
        <p className="mt-2 font-sans text-[0.8125rem] uppercase tracking-[0.16em] text-gold-light">
          {item.callout}
        </p>
      )}
    </motion.li>
  );
}

function Section({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: HappyHourItem[];
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-36 border-t border-cream/15 pt-10 md:scroll-mt-40"
    >
      <h2 className="font-serif text-[1.75rem] font-normal uppercase tracking-[0.16em] text-gold md:text-[2rem]">
        {title}
      </h2>
      <ul className="mt-9 grid list-none gap-x-16 gap-y-8 lg:grid-cols-2">
        {items.map((item, idx) => (
          <ItemRow key={item.name} item={item} index={idx} />
        ))}
      </ul>
    </motion.section>
  );
}

export default function HappyHourPage() {
  return (
    <div className="min-h-screen pt-28 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <Ornament className="mx-auto mb-7 h-7 w-auto text-gold" />
        <h1 className="heading-xl text-gold">Happy Hour</h1>

        {/*
          A description list rather than styled lines, so the pairing of each
          window with its hours survives without the visual formatting.
        */}
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          {happyHourSchedule.map((slot) => (
            <div key={slot.title}>
              <dt className="font-sans text-xs uppercase tracking-[0.18em] text-gold-light">
                {slot.title}
              </dt>
              <dd className="mt-2 text-cream/85">
                <span className="block">{slot.days}</span>
                <span className="block tabular-nums">{slot.hours}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-7 text-sm leading-relaxed text-cream/70">
          {happyHourNote}
        </p>

        <MenuSwitch active="happy-hour" />
      </motion.div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="mt-16 space-y-16 md:space-y-20">
          <Section
            id="drink-specials"
            title="Drink Specials"
            items={happyHourDrinks}
          />
          <Section
            id="food-specials"
            title="Food Specials"
            items={happyHourFood}
          />
        </div>

        <div className="mt-20 border-t border-cream/15 pt-9 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-cream/60">
            Happy Hour pricing applies during the hours above. Please inform
            your server of any allergies.
          </p>
        </div>
      </div>
    </div>
  );
}
