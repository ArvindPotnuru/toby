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
  /**
   * The kitchen and the bar keep different hours: the bar stays open after the
   * kitchen stops serving, so the two are published separately.
   *
   * `venue` is the overall business hours, used for the Restaurant structured
   * data — the whole room is open 11:30 AM to midnight, which is what a search
   * engine should report, not the kitchen's earlier close.
   *
   * No separate opening time has been provided for the bar itself. 11:30 AM is
   * the only opening time on record, and it belongs to the venue, so the bar
   * is published as a closing time only rather than guessing that it opens
   * when the kitchen does.
   */
  hours: {
    kitchen: [
      { days: "Monday – Saturday", time: "11:30 AM – 10:00 PM" },
      { days: "Sunday", time: "11:30 AM – 9:30 PM" },
    ],
    /** One-line form for tight spaces such as the footer. */
    kitchenCompact: "Mon–Sat 11:30 AM–10:00 PM; Sun 11:30 AM–9:30 PM",
    bar: "Open until midnight daily",
    barNote: "The bar stays open after the kitchen closes.",
    venue: { opens: "11:30", closes: "00:00" },
  },
  // Broad positioning used in the homepage <title>. Intentionally not a cuisine
  // classification — Toby is a neighborhood grill and bar with a varied menu.
  positioning: "Neighborhood Grill & Bar",
  phones: [
    { display: "(862) 219-5198", tel: "+18622195198" },
    { display: "(862) 219-5199", tel: "+18622195199" },
  ],
  email: "admin@tobygrillandbar.com",
  /**
   * Gates every Order Online call to action — the header, the mobile menu and
   * its sticky bar, the footer, and the prompts on the home, menu and contact
   * pages. Turning this off hides all of them at once and removes the padding
   * the sticky bar needs, so the flag is the only switch that should ever be
   * touched to pause ordering.
   */
  onlineOrderingEnabled: true,
  orderOnlineUrl:
    "https://order.toasttab.com/online/toby-grill-and-bar-275-new-jersey-10-suite-230",
  openGraphImage: "/images/toby-logo.png",
  social: {
    instagram: "https://www.instagram.com/tobygrillandbar/",
    facebook: "https://www.facebook.com/profile.php?id=61590978008091",
    tiktok: "https://www.tiktok.com/@tobygrillandbar",
  },
};
