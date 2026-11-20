"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  menuSections,
  menuDisclaimers,
  menuGlutenFreeLegend,
} from "@/data/menu";
import MenuSectionComponent from "@/components/MenuSection";
import MenuSwitch from "@/components/MenuSwitch";
import SpecialCallout from "@/components/SpecialCallout";
import { happyHourShort } from "@/data/happy-hour";
import { lunchSpecial, lunchSpecialPrice } from "@/data/lunch-special";
import GlutenFreeMark from "@/components/GlutenFreeMark";
import Ornament from "@/components/Ornament";
import OrderOnlineButton from "@/components/OrderOnlineButton";
import { siteConfig } from "@/lib/seo-config";

export default function MenuPage() {
  const [activeSection, setActiveSection] = useState(menuSections[0].id);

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

    menuSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen pt-28 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <Ornament className="mx-auto mb-7 h-7 w-auto text-gold" />
        <h1 className="heading-xl text-gold">Our Menu</h1>
        <p className="lede mt-6 text-cream/70">
          Starters, soups and salads, mains, handhelds, a kids menu, sides,
          and soft drinks — served daily in {siteConfig.address.city}.
        </p>
        {siteConfig.onlineOrderingEnabled && (
          <div className="mt-8">
            <OrderOnlineButton variant="primary" />
          </div>
        )}
        <MenuSwitch active="food" />
      </motion.div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-4 px-6 md:grid-cols-2">
        <SpecialCallout
          heading={`Lunch Special — ${lunchSpecialPrice}`}
          lines={[
            lunchSpecial.offer,
            `${lunchSpecial.availability.short} · ${lunchSpecial.dineInOnly}`,
          ]}
          href="/lunch-special"
          cta="View Lunch Special"
        />
        <SpecialCallout
          heading="Looking for Happy Hour?"
          lines={[
            `Happy Hour ${happyHourShort.afternoon} · Late Night ${happyHourShort.lateNight}`,
          ]}
          href="/happy-hour"
          cta="View Happy Hour Menu"
        />
      </div>

      {/* Section navigation */}
      <nav
        aria-label="Menu sections"
        className="sticky top-[60px] z-30 mt-12 border-y border-cream/10 bg-charcoal/95 backdrop-blur-sm"
      >
        <ul className="menu-tabs mx-auto flex max-w-5xl list-none gap-2 overflow-x-auto px-6 py-3.5 lg:justify-center">
          {menuSections.map(({ id, title }) => {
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
          {menuSections.map((section) => (
            <MenuSectionComponent key={section.id} section={section} />
          ))}
        </div>

        {siteConfig.onlineOrderingEnabled && (
          <div className="mt-16 text-center">
            <OrderOnlineButton variant="primary" />
          </div>
        )}

        <div className="mt-20 border-t border-cream/15 pt-9 text-center">
          {/* Legend for the crossed-wheat symbol used against dishes above. */}
          <p className="flex items-center justify-center gap-2 text-sm text-cream/70">
            <GlutenFreeMark className="text-base" />
            {menuGlutenFreeLegend}
          </p>

          {menuDisclaimers.map((note) => (
            <p
              key={note}
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream/60"
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
