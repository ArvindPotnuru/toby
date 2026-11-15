import Link from "next/link";

/**
 * A compact pointer to one of the specials, used on the food and bar menus.
 *
 * Deliberately small: it states when the offer runs and links out rather than
 * repeating the special's own menu, so the regular menus stay about regular
 * prices. Shared by happy hour and the lunch special so the two read alike.
 */
export default function SpecialCallout({
  heading,
  lines,
  href,
  cta,
  className = "",
}: {
  heading: string;
  /** One or more plain-text lines — the times, and any condition. */
  lines: string[];
  href: string;
  cta: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-gold/25 bg-charcoal-light px-6 py-5 text-center ${className}`}
    >
      <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold-light">
        {heading}
      </p>
      {lines.map((line) => (
        <p key={line} className="mt-2 text-sm leading-relaxed text-cream/75">
          {line}
        </p>
      ))}
      <Link
        href={href}
        className="mt-3 inline-block font-sans text-xs uppercase tracking-[0.18em] text-cream underline underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-light"
      >
        {cta}
      </Link>
    </div>
  );
}
