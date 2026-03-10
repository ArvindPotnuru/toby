import Link from "next/link";
import { siteConfig } from "@/lib/seo-config";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YelpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3v4M12 17v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M3 12h4M17 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-charcoal-light border-t-2 border-gold/30">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-cream mb-4">
              {siteConfig.name}
            </h2>
            <p className="text-cream/80 text-sm leading-relaxed">
              {siteConfig.address.full}
            </p>
            <p className="text-cream/80 text-sm mt-2">{siteConfig.hours}</p>
          </div>

          <div>
            <h3 className="font-serif text-lg text-cream mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-cream/80 hover:text-gold-light text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg text-cream mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                {/* TODO: Replace with real Instagram URL */}
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                {/* TODO: Replace with real Facebook URL */}
                <FacebookIcon />
              </a>
              <a
                href="#"
                aria-label="Yelp"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                {/* TODO: Replace with real Yelp URL */}
                <YelpIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10">
          <p className="text-cream/60 text-sm text-center">
            We accept: Mastercard, Visa & American Express
          </p>
          <p className="text-cream/50 text-sm text-center mt-2">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
