"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/seo-config";

const navLinks = [
  { href: "/about", label: "Chef Story" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        isScrolled
          ? "bg-charcoal/95 backdrop-blur-sm shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
        <Link
          href="/"
          className="font-serif text-xl md:text-2xl text-cream hover:text-gold-light transition-colors"
        >
          {siteConfig.name}
        </Link>

        <div className="flex items-center gap-3 text-sm font-medium md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.href === "/menu"
                  ? "rounded-full bg-gold px-4 py-2 text-charcoal transition-colors hover:bg-gold-light"
                  : "hidden text-cream/80 transition-colors hover:text-gold-light sm:inline"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
