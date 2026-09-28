"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import BrandLogo from "@/components/BrandLogo";
import OrderOnlineButton from "@/components/OrderOnlineButton";
import { siteConfig } from "@/lib/seo-config";

const navLinks = [
  { href: "/about", label: "Chef Story" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solid = isScrolled || isOpen;

  /**
   * Only the homepage has a photographic hero behind the header, and only until
   * the visitor scrolls. In that state the header sits transparent over the
   * photograph in white; everywhere else it keeps the existing ivory/black
   * treatment.
   */
  const overHero = pathname === "/" && !solid;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-charcoal/95 backdrop-blur-sm border-b border-cream/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center py-1"
          aria-label="Toby Grill and Bar — home"
        >
          <BrandLogo
            size="header"
            tone={overHero ? "light" : "ink"}
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-sans text-xs uppercase tracking-[0.2em] transition-colors ${
                overHero
                  ? "text-white/85 hover:text-white"
                  : "text-cream/80 hover:text-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {siteConfig.onlineOrderingEnabled && (
            <OrderOnlineButton variant="nav" />
          )}
          <Link
            href="/menu"
            className={`rounded-none border px-5 py-2 font-sans text-xs uppercase tracking-[0.2em] transition-colors ${
              overHero
                ? "border-white/70 text-white hover:bg-white hover:text-[#0a0806]"
                : "border-cream text-cream hover:bg-cream hover:text-charcoal"
            }`}
          >
            View Menu
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className={`flex h-10 w-10 items-center justify-center md:hidden ${
            overHero ? "text-white" : "text-cream"
          }`}
        >
          <span className="sr-only">Menu</span>
          {isOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-cream/10 bg-charcoal/98 backdrop-blur-sm md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-cream/10 py-4 font-sans text-sm uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
            {siteConfig.onlineOrderingEnabled && (
              <div className="border-b border-cream/10 py-4">
                <OrderOnlineButton
                  variant="primary"
                  className="block w-full"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
