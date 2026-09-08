/**
 * Toggle SITE_LIVE to `true` when the site is ready for public indexing.
 * When false: all pages get noindex/nofollow meta tags and robots.txt blocks all crawlers.
 * When true: normal SEO behavior with proper meta tags and open robots.txt.
 */
export const SITE_LIVE = true;

export const siteConfig = {
  name: "Toby Grill and Bar",
  domain: "tobygrillandbar.com",
  url: "https://tobygrillandbar.com",
  tagline: "Neighborhood Grill & Bar • Succasunna, NJ",
  description:
    "Toby Grill and Bar is a neighborhood grill and bar in Succasunna, NJ serving steaks, seafood, lamb, burgers, pizza, rice bowls, handcrafted drinks and more.",
  address: {
    street: "275 Route 10 East, Suite 230",
    city: "Succasunna",
    state: "NJ",
    zip: "07876",
    full: "275 Route 10 East, Suite 230, Succasunna, NJ 07876",
  },
  hours: "Open Daily 11:30 AM – 12:00 AM",
  // Broad positioning used in the homepage <title>. Intentionally not a cuisine
  // classification — Toby is a neighborhood grill and bar with a varied menu.
  positioning: "Neighborhood Grill & Bar",
  phones: [
    { display: "(862) 219-5198", tel: "+18622195198" },
    { display: "(862) 219-5199", tel: "+18622195199" },
  ],
  email: "admin@tobygrillandbar.com",
  onlineOrderingEnabled: false,
  orderOnlineUrl:
    "https://order.toasttab.com/online/toby-grill-and-bar-275-new-jersey-10-suite-230",
  openGraphImage: "/images/toby-logo.png",
  social: {
    instagram: "https://www.instagram.com/tobygrillandbar/",
    facebook: "https://www.facebook.com/profile.php?id=61590978008091",
    tiktok: "https://www.tiktok.com/@tobygrillandbar",
  },
};
