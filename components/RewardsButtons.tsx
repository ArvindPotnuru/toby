"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/seo-config";
import { rewardsCta } from "@/data/rewards";
import { trackRewardsEvent, type RewardsPlacement } from "@/lib/analytics";

/**
 * Every Toast rewards link on the site goes through this file, so the two URLs
 * are written once, the external-link attributes cannot be forgotten, and each
 * click reports the placement it came from.
 *
 * Button styling matches the existing buttons rather than inventing a rewards
 * look: `primary` is the filled black call to action used by Order Online and
 * the menu pages, `outline` the bordered one beside it.
 */

type Variant = "primary" | "outline";

const variantClasses: Record<Variant, string> = {
  primary:
    "rounded-none bg-gold px-9 py-4 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-charcoal transition-colors duration-300 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal",
  outline:
    "rounded-none border border-cream px-9 py-4 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-cream transition-colors duration-300 hover:bg-cream hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal",
};

/**
 * Toast is another origin, so these open in a new tab with `noopener` — the
 * new page gets no handle on this one through `window.opener`.
 */
function ToastLink({
  href,
  label,
  ariaLabel,
  className,
  onActivate,
}: {
  href: string;
  label: string;
  ariaLabel: string;
  className: string;
  onActivate: () => void;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={onActivate}
      className={`inline-block text-center ${className}`}
    >
      {label}
    </a>
  );
}

export function JoinRewardsButton({
  placement,
  variant = "primary",
  label = rewardsCta.join,
  className = "",
}: {
  placement: RewardsPlacement;
  variant?: Variant;
  label?: string;
  className?: string;
}) {
  return (
    <ToastLink
      href={siteConfig.rewards.signupUrl}
      label={label}
      ariaLabel={`${label} — sign up through Toast, opens in a new tab`}
      className={`${variantClasses[variant]}${className ? ` ${className}` : ""}`}
      onActivate={() => trackRewardsEvent("rewards_signup_click", placement)}
    />
  );
}

export function CheckRewardsButton({
  placement,
  variant = "outline",
  label = rewardsCta.check,
  className = "",
}: {
  placement: RewardsPlacement;
  variant?: Variant;
  label?: string;
  className?: string;
}) {
  return (
    <ToastLink
      href={siteConfig.rewards.lookupUrl}
      label={label}
      ariaLabel={`${label} — check your rewards through Toast, opens in a new tab`}
      className={`${variantClasses[variant]}${className ? ` ${className}` : ""}`}
      onActivate={() => trackRewardsEvent("rewards_lookup_click", placement)}
    />
  );
}

/** The quieter inline forms, for prose and the footer. */
export function JoinRewardsLink({
  placement,
  label = rewardsCta.join,
  className = "",
}: {
  placement: RewardsPlacement;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={siteConfig.rewards.signupUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackRewardsEvent("rewards_signup_click", placement)}
      className={`underline underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold${className ? ` ${className}` : ""}`}
    >
      {label}
    </a>
  );
}

export function CheckRewardsLink({
  placement,
  label = rewardsCta.check,
  className = "",
}: {
  placement: RewardsPlacement;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={siteConfig.rewards.lookupUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackRewardsEvent("rewards_lookup_click", placement)}
      className={`underline underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold${className ? ` ${className}` : ""}`}
    >
      {label}
    </a>
  );
}

/** Internal link through to /rewards, tracked so the two can be compared. */
export function LearnMoreLink({
  placement,
  label,
  className = "",
}: {
  placement: RewardsPlacement;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href="/rewards"
      onClick={() => trackRewardsEvent("rewards_learn_more_click", placement)}
      className={className}
    >
      {label}
    </Link>
  );
}
