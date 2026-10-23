import Link from "next/link";
import { happyHourShort } from "@/data/happy-hour";

/**
 * A one-line pointer to happy hour, shown on the food and bar menus.
 *
 * Deliberately small: it names the two windows and links out rather than
 * repeating any of the happy hour menu, so the regular menus stay about
 * regular prices.
 */
export default function HappyHourCallout({
  heading,
  className = "",
}: {
  heading: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-gold/25 bg-charcoal-light px-6 py-5 text-center ${className}`}
    >
      <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold-light">
        {heading}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-cream/75">
        Happy Hour {happyHourShort.afternoon} · Late Night{" "}
        {happyHourShort.lateNight}
      </p>
      <Link
        href="/happy-hour"
        className="mt-3 inline-block font-sans text-xs uppercase tracking-[0.18em] text-cream underline underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-light"
      >
        View Happy Hour Menu
      </Link>
    </div>
  );
}
