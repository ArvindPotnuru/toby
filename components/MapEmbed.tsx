import { siteConfig } from "@/lib/seo-config";

export default function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-lg border border-cream/10 shadow-lg">
      <iframe
        src="https://maps.google.com/maps?q=275+Route+10+East+Suite+230,+Succasunna,+NJ+07876&output=embed"
        width="100%"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`${siteConfig.name} location`}
        className="h-64 w-full md:h-80"
      />
    </div>
  );
}
