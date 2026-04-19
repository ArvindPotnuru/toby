/**
 * Toggle SITE_LIVE to `true` when the site is ready for public indexing.
 * When false: all pages get noindex/nofollow meta tags and robots.txt blocks all crawlers.
 * When true: normal SEO behavior with proper meta tags and open robots.txt.
 */
export const SITE_LIVE = true;

export const siteConfig = {
  name: "Cinnamon Grill and Bar",
  domain: "cinnamongrillandbar.com",
  url: "https://cinnamongrillandbar.com",
  tagline: "Indian Fusion • Grill & Bar • Succasunna, NJ",
  description:
    "Cinnamon Grill and Bar — a premium Indian fusion restaurant and bar in Succasunna, NJ. Experience modern Indian cuisine with a contemporary grill and bar atmosphere. Opening Spring 2026.",
  address: {
    street: "275 Route 10 East, Suite 230",
    city: "Succasunna",
    state: "NJ",
    zip: "07876",
    full: "275 Route 10 East, Suite 230, Succasunna, NJ 07876",
  },
  hours: "Open Daily 11:30 AM – 12:00 AM",
  cuisine: "Indian Fusion",
  openGraphImage: "/images/og-image.jpg", // TODO: Replace with actual OG image
};
