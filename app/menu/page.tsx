"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { menuSections } from "@/data/menu";
import MenuSectionComponent from "@/components/MenuSection";
import Ornament from "@/components/Ornament";
import OrderOnlineButton from "@/components/OrderOnlineButton";
import { siteConfig, MENU_COMING_SOON } from "@/lib/seo-config";

export default function MenuPage() {
  // Both states are kept in place so restoring the menu is one flag flip.
  return MENU_COMING_SOON ? <MenuComingSoon /> : <FullMenu />;
}

function MenuComingSoon() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl"
      >
        <Ornament className="mx-auto mb-8 h-8 w-auto text-gold" />

        <p className="eyebrow text-gold-light">Coming Soon</p>

        <h1 className="heading-xl mt-6 text-gold">Our Menu</h1>

        <p className="lede mx-auto mt-7 max-w-lg text-cream/75">
          Our kitchen has been busy reworking the menu — look forward to
          something exciting. The new menu will be posted here shortly.
        </p>

        <div className="mx-auto mt-12 max-w-sm border-t border-cream/15 pt-9">
          <p className="text-cream/70">
            In the meantime, give us a call and we&apos;ll happily talk you
            through what we&apos;re serving today.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3">
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="heading-sm text-gold transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
              >
                {phone.display}
              </a>
            ))}
          </div>

          <p className="mt-8 text-sm text-cream/60">{siteConfig.hours}</p>
        </div>

        {siteConfig.onlineOrderingEnabled && (
          <div className="mt-10">
            <OrderOnlineButton variant="primary" />
          </div>
        )}
      </motion.div>
    </div>
  );
}

function FullMenu() {
  const [activeSection, setActiveSection] = useState(menuSections[0].id);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const sorted = visible.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          setActiveSection(sorted[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -60% 0px", threshold: 0.1 }
    );

    menuSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (!tabsContainerRef.current) return;
    const activeTab = tabsContainerRef.current.querySelector(
      `[data-section="${activeSection}"]`
    );
    if (activeTab) {
      activeTab.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeSection]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 text-center mb-10"
      >
        <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
        <h1 className="heading-xl text-gold mb-4">
          Our Menu
        </h1>
        <p className="text-cream/70 max-w-xl mx-auto">
          Soups, salads, appetizers, pasta classics, rice bowls, burgers, pizza,
          drinks, and desserts — transcribed from the latest owner menu notes.
        </p>
        {siteConfig.onlineOrderingEnabled && (
          <div className="mt-8">
            <OrderOnlineButton variant="primary" />
          </div>
        )}
      </motion.div>

      {/* Sticky section tabs */}
      <div className="sticky top-[64px] z-30 bg-charcoal/95 backdrop-blur-sm border-b border-cream/10">
        <div className="mx-auto max-w-5xl">
          {/* Mobile: horizontal scroll tabs */}
          <div
            ref={tabsContainerRef}
            className="menu-tabs flex overflow-x-auto gap-1 px-4 py-3 lg:hidden"
          >
            {menuSections.map(({ id, title }) => (
              <button
                key={id}
                data-section={id}
                onClick={() => scrollToSection(id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-base font-medium transition-all ${
                  activeSection === id
                    ? "bg-gold text-charcoal"
                    : "text-cream/70 hover:text-cream hover:bg-cream/10"
                }`}
              >
                {title}
              </button>
            ))}
          </div>

          {/* Desktop: wrapped tabs */}
          <div className="hidden lg:flex flex-wrap gap-2 px-6 py-3 justify-center">
            {menuSections.map(({ id, title }) => (
              <button
                key={id}
                data-section={id}
                onClick={() => scrollToSection(id)}
                className={`rounded-full px-4 py-1.5 text-base font-medium transition-all ${
                  activeSection === id
                    ? "bg-gold text-charcoal"
                    : "text-cream/70 hover:text-cream hover:bg-cream/10"
                }`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="mx-auto max-w-3xl px-6 pt-12">
        <div className="space-y-16">
          {menuSections.map((section) => (
            <MenuSectionComponent key={section.id} section={section} />
          ))}
        </div>

        {siteConfig.onlineOrderingEnabled && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-xl border border-gold/30 bg-charcoal-light p-6 md:p-8 text-center"
          >
            <p className="text-cream/80 leading-relaxed mb-6">
              Prefer takeout? Order your favorites online through Toast.
            </p>
            <OrderOnlineButton variant="primary" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-xl border border-gold/30 bg-charcoal-light p-6 md:p-8 text-center"
        >
          <p className="text-cream/80 leading-relaxed">
            Modifications and substitutions may be accommodated when possible.
            Consuming raw or undercooked meats, seafood, shellfish, or eggs may
            increase risk of foodborne illness. Please inform your server of any
            allergies.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
