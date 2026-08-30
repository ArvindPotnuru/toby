/**
 * Toggle SITE_LIVE to `true` when the site is ready for public indexing.
 * When false: all pages get noindex/nofollow meta tags and robots.txt blocks all crawlers.
 * When true: normal SEO behavior with proper meta tags and open robots.txt.
 */
export const SITE_LIVE = true;

/**
 * Temporary: the printed menu has changed substantially, so the transcribed
 * menu in data/menu.ts is out of date and is not shown. While this is true the
 * /menu page and the homepage menu section both say "Coming Soon".
 *
 * To restore the menu: update data/menu.ts, then set this to false. Nothing
 * else needs changing — the full menu markup is still in place behind it.
 */
export const MENU_COMING_SOON = true;

export const siteConfig = {
  name: "Toby Grill and Bar",
  domain: "tobygrillandbar.com",
  url: "https://tobygrillandbar.com",
  tagline: "Italian-American Fusion • Grill & Bar • Succasunna, NJ",
  description:
    "Toby Grill and Bar is now open in Succasunna, NJ. Enjoy Italian-American favorites, seafood, lamb, burgers, rice bowls, handcrafted drinks, and warm neighborhood hospitality.",
  address: {
    street: "275 Route 10 East, Suite 230",
    city: "Succasunna",
    state: "NJ",
    zip: "07876",
    full: "275 Route 10 East, Suite 230, Succasunna, NJ 07876",
  },
  hours: "Open Daily 11:30 AM – 12:00 AM",
  cuisine: "Italian-American Fusion",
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
