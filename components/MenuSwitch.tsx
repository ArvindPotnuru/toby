"use client";

import Link from "next/link";

/**
 * Switches between the two halves of the menu. Rendered near the top of both
 * /menu and /bar-menu so the drinks list is discoverable from the food list
 * and vice versa.
 *
 * Real links rather than JS tabs: each menu is its own route, so both are
 * directly linkable, crawlable, and keyboard-navigable for free. `aria-current`
 * marks the page you are on.
 */

const tabs = [
  { key: "food", href: "/menu", label: "Food Menu" },
  { key: "bar", href: "/bar-menu", label: "Bar Menu" },
  { key: "happy-hour", href: "/happy-hour", label: "Happy Hour" },
  { key: "lunch-special", href: "/lunch-special", label: "Lunch Special" },
] as const;

export default function MenuSwitch({
  active,
}: {
  active: (typeof tabs)[number]["key"];
}) {
  const activeHref = tabs.find((t) => t.key === active)?.href;

  return (
    // Wraps on narrow screens rather than overflowing, now that a third menu
    // has joined the two.
    <nav aria-label="Menu" className="mt-9 flex justify-center">
      <ul className="flex list-none flex-wrap items-center justify-center gap-1 rounded-full border border-cream/15 p-1">
        {tabs.map(({ href, label }) => {
          const isActive = href === activeHref;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-block rounded-full px-5 py-2 font-sans text-xs uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal ${
                  isActive
                    ? "bg-gold text-charcoal"
                    : "text-cream/70 hover:bg-cream/10 hover:text-cream"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
