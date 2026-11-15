import { siteConfig } from "@/lib/seo-config";
import { happyHourSchedule } from "@/data/happy-hour";
import { lunchSpecial } from "@/data/lunch-special";

/**
 * Kitchen and bar hours, rendered from the shared config so every page agrees.
 *
 * The bar closes later than the kitchen, so the two are always labelled and
 * never merged into a single line. The bar has no published opening time, so
 * only its closing time is shown.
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
        <p className={labelClassName}>Kitchen Hours</p>
        {siteConfig.hours.kitchen.map((row) => (
          <p key={row.days}>
            {row.days}: {row.time}
          </p>
        ))}
      </div>
      <div>
        <p className={labelClassName}>Bar Hours</p>
        <p>{siteConfig.hours.bar}</p>
        <p className="mt-1 text-sm text-cream/60">
          {siteConfig.hours.barNote}
        </p>
      </div>

      {/*
        Happy hour is a price window, not an opening time, so it is labelled
        and listed apart from the two above rather than alongside them.
      */}
      <div>
        <p className={labelClassName}>Happy Hour</p>
        <p>
          {happyHourSchedule[0].days}, {happyHourSchedule[0].hours}
        </p>
        <p className="mt-1">
          <span className="text-cream/60">
            {happyHourSchedule[1].title}:{" "}
          </span>
          {happyHourSchedule[1].days}, {happyHourSchedule[1].hours}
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
 * The same information condensed to two lines, for the footer.
 */
export function HoursCompact({ className = "" }: { className?: string }) {
  return (
    <>
      <p className={className}>
        <span className="text-cream/60">Kitchen:</span>{" "}
        {siteConfig.hours.kitchenCompact}
      </p>
      <p className={className}>
        <span className="text-cream/60">Bar:</span> {siteConfig.hours.bar}
      </p>
    </>
  );
}
