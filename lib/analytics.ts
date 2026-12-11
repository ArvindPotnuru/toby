/**
 * A thin wrapper over the Google tag already installed by
 * `components/GoogleAnalytics.tsx`. It deliberately does not load a second
 * analytics library, create a second measurement ID, or send its own
 * `page_view` — GA4's enhanced measurement already counts page views from
 * browser History events, and adding another would double-count navigation.
 *
 * `gtag` is absent in development and would be absent if the measurement ID
 * were ever blanked, so every call is a no-op unless the real tag is loaded.
 * Nothing here throws when analytics is switched off.
 *
 * No personal information is ever passed through this. The payload is limited
 * to the event name and the placement it came from; names, email addresses
 * and membership details stay with Toast, which the site never reads.
 */

/** Where in the site an interaction started. */
export type RewardsPlacement =
  | "homepage_banner"
  | "homepage_rewards"
  | "navigation"
  | "rewards_hero"
  | "rewards_card"
  | "rewards_faq"
  | "rewards_bottom_cta"
  | "footer";

/**
 * Rewards events.
 *
 * `rewards_signup_click` records a click on a signup button and nothing more.
 * It is NOT a completed registration: Toast owns that step, off-site, and the
 * site never learns whether it finished. Any funnel built on this event has to
 * treat it as intent, not membership.
 */
export type RewardsEvent =
  | "rewards_page_view"
  | "rewards_signup_click"
  | "rewards_lookup_click"
  | "rewards_learn_more_click";

type Gtag = (
  command: "event",
  eventName: string,
  params?: Record<string, string>
) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export function trackRewardsEvent(
  event: RewardsEvent,
  placement: RewardsPlacement
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", event, { placement });
}
