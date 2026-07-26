"use client";

import { motion } from "framer-motion";
import type { MenuItem, MenuSection } from "@/data/menu";

function formatPrice(price: number | string): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  const parts = String(price).split(/\s*\/\s*/);
  return parts.map((p) => `$${p.trim()}`).join(" / ");
}

function MenuItemRow({
  item,
  index,
  hidePrice = false,
}: {
  item: MenuItem;
  index: number;
  hidePrice?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="mb-7"
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="min-w-0 flex-1 font-sans text-base font-bold leading-snug text-cream md:text-lg">
          {item.name}
        </span>
        {!hidePrice && (
          <>
            <span
              className="hidden min-w-[1rem] flex-1 border-b border-dotted border-cream/40 self-end mb-1 sm:block"
              aria-hidden
            />
            <span className="shrink-0 font-sans text-base tabular-nums text-gold md:text-lg">
              {formatPrice(item.price)}
            </span>
          </>
        )}
      </div>
      {item.description && (
        <p className="mt-1.5 text-[0.9375rem] italic leading-relaxed text-cream/80 md:text-base lg:text-lg">
          {item.description}
        </p>
      )}
    </motion.div>
  );
}

export default function MenuSection({ section }: { section: MenuSection }) {
  const isKids = section.id === "kids";
  const kidsPrice = isKids && section.items?.[0] ? formatPrice(section.items[0].price) : null;

  return (
    <motion.section
      id={section.id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-24"
    >
      <div className="mb-8">
        {isKids && kidsPrice && (
          <p className="mb-1 font-serif text-3xl text-gold md:text-4xl">
            {kidsPrice}
          </p>
        )}
        <h2 className="font-serif text-3xl text-gold md:text-4xl">
          {section.title}
        </h2>
        {section.note && (
          <p className="mt-2 text-base italic text-cream/80 md:text-lg">
            {section.note}
          </p>
        )}
      </div>

      {section.subsections ? (
        <div className="space-y-10">
          {section.subsections.map((subsection, subIdx) => (
            <motion.div
              key={subsection.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: subIdx * 0.1 }}
            >
              <h3 className="mb-4 font-sans text-xl font-medium text-gold-light md:text-2xl">
                {subsection.title}
              </h3>
              <div>
                {subsection.items.map((item, idx) => (
                  <MenuItemRow key={item.name} item={item} index={idx} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      ) : section.items ? (
        <div>
          {section.items.map((item, idx) => (
            <MenuItemRow
              key={item.name}
              item={item}
              index={idx}
              hidePrice={isKids}
            />
          ))}
        </div>
      ) : null}
    </motion.section>
  );
}
