"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  barSections,
  bottlesAndCans,
  cocktailPrice,
  cocktails,
  draftBeer,
  draftBeerNote,
  wineGroups,
} from "@/data/bar-menu";
import {
  BarSection,
  BeerList,
  CocktailList,
  WineList,
} from "@/components/BarMenuSection";
import CocktailGlassSprite from "@/components/CocktailGlassSprite";
import MenuSwitch from "@/components/MenuSwitch";
import SpecialCallout from "@/components/SpecialCallout";
import { happyHourShort } from "@/data/happy-hour";
import Ornament from "@/components/Ornament";
import { siteConfig } from "@/lib/seo-config";

export default function BarMenuPage() {
  const [activeSection, setActiveSection] = useState(barSections[0].id);

  // Highlights the nav chip for the section currently in view. Navigation
  // itself is plain anchor links, so it works without this and without JS.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-160px 0px -60% 0px", threshold: 0 }
    );

    barSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen pt-28 pb-24">
      {/* Glass shapes, defined once and referenced by each cocktail. */}
      <CocktailGlassSprite />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <Ornament className="mx-auto mb-7 h-7 w-auto text-gold" />
        <h1 className="heading-xl text-gold">Bar Menu</h1>
        <p className="lede mt-6 text-cream/70">
          Cocktails, draft beer, wine, and bottles and cans — poured daily in{" "}
          {siteConfig.address.city}.
        </p>
        <MenuSwitch active="bar" />
      </motion.div>

      <div className="mx-auto mt-10 max-w-2xl px-6">
        <SpecialCallout
          heading="Happy Hour is here"
          lines={[
            `Happy Hour ${happyHourShort.afternoon} · Late Night ${happyHourShort.lateNight}`,
          ]}
          href="/happy-hour"
          cta="View Happy Hour Menu"
        />
      </div>

      {/* Section navigation */}
      <nav
        aria-label="Bar menu sections"
        className="sticky top-[60px] z-30 mt-12 border-y border-cream/10 bg-charcoal/95 backdrop-blur-sm"
      >
        <ul className="menu-tabs mx-auto flex max-w-5xl list-none gap-2 overflow-x-auto px-6 py-3.5 lg:justify-center">
          {barSections.map(({ id, title }) => {
            const isActive = activeSection === id;
            return (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`inline-block rounded-full px-4 py-1.5 font-sans text-xs uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal ${
                    isActive
                      ? "bg-gold text-charcoal"
                      : "text-cream/65 hover:bg-cream/10 hover:text-cream"
                  }`}
                >
                  {title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl px-6">
        <div className="mt-16 space-y-16 md:space-y-20">
          <BarSection
            id="cocktails"
            title="Cocktails"
            priceNote={`${cocktailPrice}`}
          >
            <CocktailList cocktails={cocktails} />
          </BarSection>

          <BarSection id="draft-beer" title="Draft Beer">
            {/* Not from the printed menu — the taps rotate. */}
            <p className="mb-8 font-sans text-[0.9375rem] italic leading-relaxed text-cream/55">
              {draftBeerNote}
            </p>
            <BeerList beers={draftBeer} />
          </BarSection>

          <BarSection id="wine" title="Wine">
            <div className="space-y-12">
              {wineGroups.map((group) => (
                <WineList
                  key={group.title}
                  title={group.title}
                  wines={group.wines}
                />
              ))}
            </div>
          </BarSection>

          <BarSection id="bottles-cans" title="Bottles + Cans">
            <BeerList beers={bottlesAndCans} />
          </BarSection>
        </div>

      </div>
    </div>
  );
}
