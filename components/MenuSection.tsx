"use client";

import { motion } from "framer-motion";
import GlutenFreeMark from "@/components/GlutenFreeMark";
import type {
  MenuGroup,
  MenuItem,
  MenuNote,
  MenuSection,
} from "@/data/menu";

/** The menu prices whole dollars, so no cents are shown. */
function formatPrice(price: number): string {
  return `$${price}`;
}

/**
 * Soups carry two prices, printed on the menu as "10/15" with no size labels.
 * Both are shown, separated the same way, rather than guessing at cup/bowl.
 */
function priceLabel(item: MenuItem): string {
  return item.secondPrice === undefined
    ? formatPrice(item.price)
    : `${formatPrice(item.price)} / ${formatPrice(item.secondPrice)}`;
}

function MenuItemRow({ item, index }: { item: MenuItem; index: number }) {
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
          {item.glutenFree && <GlutenFreeMark className="ml-2" />}
        </span>
        <span
          className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-cream/25"
          aria-hidden
        />
        <span className="shrink-0 font-sans text-[1.0625rem] tabular-nums text-cream/90 md:text-lg">
          {priceLabel(item)}
        </span>
      </div>

      {item.description && (
        <p className="mt-2 max-w-prose text-[0.9375rem] leading-relaxed text-cream/65 md:text-base">
          {item.description}
        </p>
      )}

      {/*
        Options that belong to this dish rather than the whole section — the
        wing sauces — sit directly beneath it so they cannot be read as
        applying to anything else.
      */}
      {item.options?.map((line) => (
        <p
          key={line}
          className="mt-2 text-[0.9375rem] leading-relaxed text-cream/75"
        >
          <span className="sr-only">Choice of sauce: </span>
          {line}
        </p>
      ))}
    </motion.li>
  );
}

function SectionNote({ note }: { note: MenuNote }) {
  return (
    <div>
      {note.label && (
        // Not uppercased: the menu prints these labels in title case
        // ("Toppings - $2 Each") and that casing is reproduced.
        <h3 className="font-sans text-[0.9375rem] font-semibold tracking-[0.04em] text-gold-light">
          {note.label}
        </h3>
      )}
      <div className={note.label ? "mt-3" : undefined}>
        {note.lines.map((line, idx) => (
          <p
            key={line}
            className="text-[0.9375rem] leading-relaxed text-cream/70"
          >
            {/*
              Some option lists are printed without a heading. Naming them for
              screen readers keeps the relationship clear without altering the
              copy the kitchen printed.
            */}
            {idx === 0 && note.srLabel && (
              <span className="sr-only">{note.srLabel}: </span>
            )}
            {line}
            {idx === note.lines.length - 1 && note.glutenFree && (
              <GlutenFreeMark className="ml-2" />
            )}
          </p>
        ))}
      </div>
    </div>
  );
}

function ItemList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="grid list-none gap-x-16 gap-y-8 lg:grid-cols-2">
      {items.map((item, idx) => (
        <MenuItemRow key={item.name} item={item} index={idx} />
      ))}
    </ul>
  );
}

function NoteList({ notes }: { notes: MenuNote[] }) {
  return (
    <div className="space-y-7">
      {notes.map((note, idx) => (
        <SectionNote key={note.label ?? note.lines[0] ?? idx} note={note} />
      ))}
    </div>
  );
}

function Group({ group }: { group: MenuGroup }) {
  return (
    <div>
      {group.title && (
        <h3 className="mb-6 font-serif text-xl tracking-[0.06em] text-gold-light md:text-[1.375rem]">
          {group.title}
        </h3>
      )}
      <ItemList items={group.items} />
      {group.notes && (
        <div className="mt-8 border-t border-cream/10 pt-7">
          <NoteList notes={group.notes} />
        </div>
      )}
    </div>
  );
}

export default function MenuSection({ section }: { section: MenuSection }) {
  return (
    <motion.section
      id={section.id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-36 border-t border-cream/15 pt-10 md:scroll-mt-40"
    >
      <h2 className="font-serif text-[1.75rem] font-normal uppercase tracking-[0.16em] text-gold md:text-[2rem]">
        {section.title}
      </h2>

      {/*
        A condition covering every dish below sits directly under the heading,
        so it is read before the items rather than after them. Set in italics
        to mark it as a note about the section rather than a dish on it.
      */}
      {section.intro && (
        <p className="mt-5 max-w-prose font-sans text-[0.9375rem] italic leading-relaxed text-cream/70">
          {section.intro}
        </p>
      )}

      <div className={section.intro ? "mt-7" : "mt-9"}>
        {section.groups ? (
          <div className="space-y-12">
            {section.groups.map((group, idx) => (
              <Group key={group.title ?? idx} group={group} />
            ))}
          </div>
        ) : (
          section.items && <ItemList items={section.items} />
        )}
      </div>

      {/*
        The rule separates the notes from the dishes above them. A section made
        only of notes — soft drinks — has nothing to separate, so it is omitted
        rather than drawing a line straight under the heading.
      */}
      {section.notes && (
        <div
          className={
            section.items || section.groups
              ? "mt-10 border-t border-cream/10 pt-7"
              : undefined
          }
        >
          <NoteList notes={section.notes} />
        </div>
      )}
    </motion.section>
  );
}
