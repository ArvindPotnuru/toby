"use client";

import { useId, useState } from "react";

/**
 * A plain, accessible accordion — the site had none, and this adds no
 * dependency for one.
 *
 * Each row is a real `<button>` inside a heading, so it is reachable and
 * operable by keyboard with no key handling of our own: Enter and Space come
 * free with the button element. `aria-expanded` reports the state and
 * `aria-controls` ties the button to its panel.
 *
 * The panel is unmounted when closed rather than hidden with CSS, so its text
 * and links stay out of the tab order and out of the accessibility tree while
 * collapsed. Several rows may be open at once; nothing here closes a row the
 * reader opened.
 *
 * `headingLevel` keeps the document outline correct — the FAQ sits under an
 * h2, so its questions are h3 by default.
 */

export type AccordionItem = {
  question: string;
  answer: React.ReactNode;
};

export default function Accordion({
  items,
  headingLevel = 3,
}: {
  items: AccordionItem[];
  headingLevel?: 2 | 3 | 4;
}) {
  const baseId = useId();
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";

  return (
    <div className="divide-y divide-cream/15 border-y border-cream/15">
      {items.map((item, idx) => {
        const isOpen = Boolean(open[idx]);
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-button-${idx}`;

        return (
          <div key={item.question}>
            <Heading className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((s) => ({ ...s, [idx]: !isOpen }))}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-sans text-[1.0625rem] font-semibold leading-snug tracking-[0.01em] text-cream transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal md:text-lg"
              >
                <span>{item.question}</span>
                {/* Rotates to a minus when open; state is on aria-expanded. */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="shrink-0 text-gold-light"
                  aria-hidden
                >
                  <path d="M5 12h14" />
                  {!isOpen && <path d="M12 5v14" />}
                </svg>
              </button>
            </Heading>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-6 pr-10 text-[0.9375rem] leading-relaxed text-cream/70 md:text-base"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
