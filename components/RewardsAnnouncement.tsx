import { rewardsAnnouncement } from "@/data/rewards";
import { JoinRewardsLink } from "@/components/RewardsButtons";
import { siteConfig } from "@/lib/seo-config";

/**
 * A compact promotional line for the top of the home page.
 *
 * It sits in the page flow directly beneath the hero rather than being pinned
 * over the header, so it covers no navigation and pushes nothing off screen,
 * and it is a band of text rather than a popup or a modal — nothing here
 * interrupts or redirects anyone.
 *
 * Switched off by clearing `siteConfig.rewardsAnnouncementEnabled`, which
 * removes it everywhere without touching the page. It is also the site's only
 * announcement band: if a second promotion ever needs one, it belongs in this
 * component rather than beside it.
 */
export default function RewardsAnnouncement() {
  if (!siteConfig.rewardsAnnouncementEnabled) return null;

  return (
    <aside
      aria-label="Toby Rewards announcement"
      className="border-b border-cream/10 bg-charcoal-light"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-x-4 gap-y-2 px-6 py-3.5 text-center sm:flex-row sm:justify-center">
        {/*
          All three benefits run to four lines on a phone, so the short form
          shows below `sm` and the full line from `sm` up. Only one is ever
          rendered to the accessibility tree — the hidden one is display:none,
          not merely transparent — so a screen reader reads it once.
        */}
        <p className="font-sans text-[0.8125rem] leading-relaxed text-cream/80 sm:hidden">
          {rewardsAnnouncement.shortText}
        </p>
        <p className="hidden font-sans text-[0.8125rem] leading-relaxed text-cream/80 sm:block">
          {rewardsAnnouncement.text}
        </p>
        <JoinRewardsLink
          placement="homepage_banner"
          label={rewardsAnnouncement.cta}
          className="shrink-0 font-sans text-[0.8125rem] font-semibold text-cream"
        />
      </div>
    </aside>
  );
}
