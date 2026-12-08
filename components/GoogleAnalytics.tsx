import Script from "next/script";
import { siteConfig } from "@/lib/seo-config";

/**
 * The Google tag (gtag.js) for GA4, rendered once from the root layout so it
 * is present on every public page and the snippet exists in exactly one place.
 *
 * `afterInteractive` is Next's strategy for a tag that must run on every page
 * but should not block the first paint, which is what Google asks for here.
 * `beforeInteractive` is deliberately not used: it would delay paint for a
 * measurement script, and Next only honours it from the root layout anyway.
 *
 * No page_view is sent from this app on client-side navigation, and that is
 * the whole reason this file has no router hooks. The App Router navigates by
 * pushing History entries, and GA4's enhanced measurement already raises its
 * own page_view from browser History events, so a second one sent from here
 * would count every soft navigation twice. That behaviour is a property
 * setting rather than something this page controls: GA4 Admin → Data streams
 * → the web stream → Enhanced measurement → "Page changes based on browser
 * history events". It ships on. If it is ever turned off, soft navigations
 * stop being counted, and the fix is to turn it back on there rather than to
 * send page_view from here.
 *
 * Not loaded outside production, so local development does not report page
 * views against the live property. A production build served locally does
 * load it, which is how the tag gets verified before it ships.
 */
export default function GoogleAnalytics() {
  const measurementId = siteConfig.googleAnalyticsId;

  if (!measurementId || process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
