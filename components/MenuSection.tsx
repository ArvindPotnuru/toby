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
      className="mb-6"
    >
      <div className="flex items-baseline gap-2">
        <span className="font-sans text-cream shrink-0">{item.name}</span>
        {!hidePrice && (
          <>
            <span
              className="flex-1 min-w-[1rem] border-b border-dotted border-cream/40 self-end mb-1"
              aria-hidden
            />
            <span className="shrink-0 font-sans text-gold tabular-nums">
              {formatPrice(item.price)}
            </span>
          </>
        )}
      </div>
      {item.description && (
        <p className="mt-0.5 text-sm text-cream/70">{item.description}</p>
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
          <p className="font-serif text-2xl md:text-3xl text-gold mb-1">
            {kidsPrice}
          </p>
        )}
        <h2 className="font-serif text-2xl md:text-3xl text-gold">
          {section.title}
        </h2>
        {section.note && (
          <p className="mt-1 text-base text-cream/80 italic">{section.note}</p>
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
              <h3 className="font-sans text-lg font-medium text-gold-light mb-4">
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
