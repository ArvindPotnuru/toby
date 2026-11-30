import { siteConfig } from "@/lib/seo-config";
import { happyHourSchedule } from "@/data/happy-hour";
import { lunchSpecial } from "@/data/lunch-special";

/**
 * Opening hours, rendered from the shared config so every page agrees.
 *
 * The kitchen and the bar open together and differ only in their last half
 * hour, so they share one block: the kitchen's schedule as the headline, the
 * bar's later close as a footnote beneath it — the same quiet treatment the
 * lunch special's dine-in condition gets.
 *
 * `labelClassName` is passed in rather than fixed here: the home page and the
 * contact page style their field labels differently, and both keep their own
 * look.
 */
export function HoursDetail({
  labelClassName,
}: {
  labelClassName: string;
}) {
  return (
    <>
      <div>
        <p className={labelClassName}>Kitchen &amp; Bar</p>
        <p>{siteConfig.hours.daily}</p>
        <p className="mt-1 text-sm text-cream/60">
          {siteConfig.hours.barNote}
        </p>
      </div>

      {/*
        Happy hour is a price window, not an opening time, so it is labelled
        and listed apart from the hours above rather than alongside them.
      */}
      <div>
        <p className={labelClassName}>{happyHourSchedule.title}</p>
        <p>
          {happyHourSchedule.days}, {happyHourSchedule.hours}
        </p>
      </div>

      {/*
        Also a promotional window rather than an opening time, and dine-in
        only, so the condition is stated alongside the hours.
      */}
      <div>
        <p className={labelClassName}>Lunch Special</p>
        <p>
          {lunchSpecial.availability.days}, {lunchSpecial.availability.hours}
        </p>
        <p className="mt-1 text-sm text-cream/60">
          {lunchSpecial.dineInOnly}
        </p>
      </div>
    </>
  );
}

/**
 * The same information condensed for the footer: the one schedule, with the
 * bar footnote kept as its own quieter line rather than dropped.
 */
export function HoursCompact({ className = "" }: { className?: string }) {
  return (
    <>
      <p className={className}>
        <span className="text-cream/60">Hours:</span>{" "}
        {siteConfig.hours.dailyCompact}
      </p>
      <p className={className}>
        <span className="text-cream/60">{siteConfig.hours.barCompact}</span>
      </p>
    </>
  );
}
