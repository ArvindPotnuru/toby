import type { GlassType } from "@/data/bar-menu";

/**
 * Glassware drawn beside each cocktail, matching the illustrations on the
 * printed bar menu. The shapes live in CocktailGlassSprite, which the page
 * renders once; this just references the right one.
 *
 * Decorative: the glass echoes the printed page and carries no information the
 * copy does not, so it is hidden from assistive tech.
 */
export default function CocktailGlassIcon({
  type,
  className = "",
}: {
  type: GlassType;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`h-[22px] w-[22px] shrink-0 md:h-[26px] md:w-[26px] ${className}`}
    >
      <use href={`#toby-glass-${type}`} />
    </svg>
  );
}
