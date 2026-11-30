import { siteConfig } from "@/lib/seo-config";

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    hasMenu: `${siteConfig.url}/menu`,
    telephone: siteConfig.phones.map((phone) => phone.tel),
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: "US",
    },
    /*
     * The overall business hours — when the room is open, 11:30 AM to
     * 10:30 PM, every day. Deliberately not the kitchen's hours: the kitchen
     * stops serving at 10:00 PM while the bar stays open another half hour,
     * so reporting the kitchen's close here would tell search engines the
     * restaurant shuts earlier than it does.
     *
     * Schema.org has no established property for a separate kitchen
     * schedule, so the kitchen hours are published in the page copy only.
     */
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: siteConfig.hours.venue.opens,
      closes: siteConfig.hours.venue.closes,
    },
    priceRange: "$$",
    paymentAccepted: "Mastercard, Visa, American Express",
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.tiktok,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
