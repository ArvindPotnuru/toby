import { siteConfig } from "@/lib/seo-config";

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

function TikTokIcon() {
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
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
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
    <footer className="bg-charcoal-light border-t border-cream/15">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <p className="font-serif text-3xl font-bold tracking-tight text-cream md:text-4xl mb-5">
              Toby
            </p>
            <p className="text-cream/80 text-sm leading-relaxed">
              {siteConfig.address.full}
            </p>
            <p className="text-cream/80 text-sm mt-2">{siteConfig.hours}</p>
            <p className="text-cream/80 text-sm mt-2">
              {siteConfig.phones.map((phone, idx) => (
                <span key={phone.tel}>
                  {idx > 0 && <span className="text-cream/40"> · </span>}
                  <a
                    href={`tel:${phone.tel}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {phone.display}
                  </a>
                </span>
              ))}
            </p>
          </div>

          <div className="md:text-right">
            <h3 className="font-serif text-lg text-cream mb-4">Follow Us</h3>
            <div className="flex gap-4 md:justify-end">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                <FacebookIcon />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                <TikTokIcon />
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
          <p className="text-cream/50 text-sm text-center">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
