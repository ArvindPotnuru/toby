"use client";

import { motion } from "framer-motion";
import CocktailGlassIcon from "@/components/CocktailGlassIcon";
import type { Beer, Cocktail, Wine } from "@/data/bar-menu";

/** The bar prices whole dollars, so no cents are shown. */
function price(value: number): string {
  return `$${value}`;
}

/**
 * Section shell, matching the food menu's headings so both halves read as one
 * document.
 */
export function BarSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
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
      <div className="mt-9">{children}</div>
    </motion.section>
  );
}

/**
 * Cocktails: name beside its glass illustration, ingredients beneath, price
 * on the right. The card prices each drink separately, so the price sits with
 * the drink and leads with the same dotted rule the beer and wine lists use.
 */
export function CocktailList({ cocktails }: { cocktails: Cocktail[] }) {
  return (
    <ul className="grid list-none gap-x-16 gap-y-9 lg:grid-cols-2">
      {cocktails.map((drink, idx) => (
        <motion.li
          key={drink.name}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: Math.min(idx, 6) * 0.04 }}
          className="break-inside-avoid"
        >
          <div className="flex items-start gap-3">
            <CocktailGlassIcon
              type={drink.glassType}
              className="mt-0.5 text-cream/55"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-3">
                <h3 className="min-w-0 font-sans text-[1.0625rem] font-semibold leading-snug tracking-[0.01em] text-cream md:text-lg">
                  {drink.name}
                </h3>
                <span
                  className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-cream/25"
                  aria-hidden
                />
                <span className="shrink-0 font-sans text-[1.0625rem] tabular-nums text-cream/90 md:text-lg">
                  {price(drink.price)}
                </span>
              </div>
              {drink.ingredients.map((line) => (
                <p
                  key={line}
                  className="mt-1.5 text-[0.8125rem] uppercase leading-relaxed tracking-[0.06em] text-cream/60 md:text-sm"
                >
                  {line}
                </p>
              ))}

              {/*
                A line belonging to this drink rather than the section — the
                spritz NA option — sits directly beneath it, in the title case
                the menu prints rather than the ingredients' upper case.
              */}
              {drink.note && (
                <p className="mt-2.5 text-[0.8125rem] italic leading-relaxed text-cream/70 md:text-sm">
                  {drink.note}
                </p>
              )}
            </div>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

/**
 * Draft beer and the bottles/cans list share a shape: name, then style, ABV
 * and serving size as secondary text, then price. ABV is omitted for the NA
 * products, which print none.
 */
export function BeerList({ beers }: { beers: Beer[] }) {
  return (
    <ul className="grid list-none gap-x-16 gap-y-6 lg:grid-cols-2">
      {beers.map((beer, idx) => (
        <motion.li
          key={`${beer.name}-${beer.size}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, delay: Math.min(idx, 8) * 0.03 }}
          className="break-inside-avoid"
        >
          <div className="flex items-baseline gap-3">
            <span className="min-w-0 font-sans text-[1.0625rem] font-semibold leading-snug tracking-[0.01em] text-cream md:text-lg">
              {beer.name}
              {/*
                Who brewed it and where, in the same quiet type the wine
                regions use, so the two halves of the bar menu read alike.
                Either may be missing: most beers lead with their brewery in
                the name and so carry only a town, and a few carry neither.
              */}
              {(beer.brewery || beer.location) && (
                <span className="block font-normal text-[0.8125rem] tracking-normal text-cream/50">
                  {[beer.brewery, beer.location].filter(Boolean).join(" · ")}
                </span>
              )}
            </span>
            <span
              className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-cream/25"
              aria-hidden
            />
            <span className="shrink-0 font-sans text-[1.0625rem] tabular-nums text-cream/90 md:text-lg">
              {price(beer.price)}
            </span>
          </div>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-cream/60">
            {[beer.style, beer.abv, beer.size].filter(Boolean).join(" · ")}
          </p>
        </motion.li>
      ))}
    </ul>
  );
}

/**
 * Wine keeps the printed menu's two prices distinct. On wide screens they sit
 * in labelled Glass and Bottle columns; on narrow screens they stack under the
 * name as "Glass $10 · Bottle $34". Bottle-only wines print an en dash in the
 * glass column and simply omit the glass price on mobile.
 */
export function WineList({
  title,
  wines,
}: {
  title: string;
  wines: Wine[];
}) {
  return (
    <div>
      <h3 className="mb-6 font-serif text-xl tracking-[0.06em] text-gold-light md:text-[1.375rem]">
        {title}
      </h3>

      {/* Column headings, wide screens only — mobile labels each price inline. */}
      <div className="hidden items-baseline gap-3 pb-2 md:flex">
        <span className="flex-1" />
        <span className="w-16 shrink-0 text-right font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-cream/45">
          Glass
        </span>
        <span className="w-16 shrink-0 text-right font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-cream/45">
          Bottle
        </span>
      </div>

      <ul className="list-none divide-y divide-cream/10">
        {wines.map((w) => (
          <li key={w.name} className="py-3">
            <div className="flex items-baseline gap-3">
              <span className="min-w-0 font-sans text-[1.0625rem] leading-snug text-cream md:text-lg">
                {w.name}
                {/* Region, in the same quiet type the beer details use. */}
                <span className="block text-[0.8125rem] text-cream/50">
                  {w.region}
                </span>
              </span>
              <span
                className="mb-1 hidden min-w-4 flex-1 self-end border-b border-dotted border-cream/20 md:block"
                aria-hidden
              />
              {/* Wide screens: two aligned price columns. */}
              <span className="hidden w-16 shrink-0 text-right font-sans text-[1.0625rem] tabular-nums text-cream/90 md:inline-block md:text-lg">
                {w.glass === null ? (
                  <span aria-hidden>–</span>
                ) : (
                  <>
                    <span className="sr-only">Glass </span>
                    {price(w.glass)}
                  </>
                )}
              </span>
              <span className="hidden w-16 shrink-0 text-right font-sans text-[1.0625rem] tabular-nums text-cream/90 md:inline-block md:text-lg">
                <span className="sr-only">Bottle </span>
                {price(w.bottle)}
              </span>
            </div>

            {/* Narrow screens: prices labelled inline beneath the name. */}
            <p className="mt-1 font-sans text-[0.9375rem] tabular-nums text-cream/70 md:hidden">
              {w.glass !== null && <>Glass {price(w.glass)} · </>}
              Bottle {price(w.bottle)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
