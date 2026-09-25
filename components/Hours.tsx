import { siteConfig } from "@/lib/seo-config";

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
