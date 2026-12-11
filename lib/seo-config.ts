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
   * The single source of truth for every published schedule. Nothing else in
   * the codebase hardcodes an opening or closing time.
   *
   * Both open at 11:30 AM and run to the same closing time every day of the
   * week, so `daily` carries the kitchen's schedule as the headline and the
   * bar's extra half hour rides underneath it as `barNote`. One block with a
   * footnote, rather than two near-identical blocks differing only in their
   * last 30 minutes.
   *
   * `venue` is when the room is open, in the 24-hour form the Restaurant
   * structured data needs — so it closes at 22:30 with the bar, not at 22:00
   * with the kitchen. Schema.org has no property for a separate kitchen
   * schedule, so the kitchen's earlier close is page copy only.
   */
  hours: {
    daily: "Monday – Sunday: 11:30 AM – 10:00 PM",
    barNote: "Bar open until 10:30 PM.",
    /** One-line forms for tight spaces such as the footer. */
    dailyCompact: "11:30 AM–10:00 PM daily",
    barCompact: "Bar open until 10:30 PM",
    venue: { opens: "11:30", closes: "22:30" },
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
  /**
   * Toast handles the loyalty programme end to end — registration, customer
   * details, membership and reward tracking all live there. The site only
   * links out; it holds no member data of its own and has no account system.
   */
  /**
   * The compact rewards band beneath the home page hero. Set to false to take
   * it down without editing the page; the /rewards page and every other
   * rewards link stay in place.
   */
  rewardsAnnouncementEnabled: true,
  rewards: {
    signupUrl:
      "https://www.toasttab.com/toby-grill-and-bar-275-new-jersey-10-suite-230/rewardsSignup",
    lookupUrl:
      "https://www.toasttab.com/toby-grill-and-bar-275-new-jersey-10-suite-230/rewardsLookup",
  },
  /**
   * GA4 measurement ID for the Google tag. Not a secret — it is served to
   * every visitor in the page, so it sits here with the rest of the public
   * site configuration rather than in an environment variable. Blank it to
   * remove the tag from the whole site.
   */
  googleAnalyticsId: "G-3477PDZZKC",
  openGraphImage: "/images/toby-logo.png",
  social: {
    instagram: "https://www.instagram.com/tobygrillandbar/",
    facebook: "https://www.facebook.com/profile.php?id=61590978008091",
    tiktok: "https://www.tiktok.com/@tobygrillandbar",
  },
};
