import { business } from "@/content/business";

/** LocalBusiness structured data from verified facts only (no rating markup). */
export function LocalBusinessJsonLd({ description }: { description: string }) {
  const a = business.address;
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    description,
    telephone: "+62-857-4902-5294",
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: `${a.district}, ${a.regency}`,
      addressRegion: a.province,
      postalCode: a.postalCode,
      addressCountry: "ID",
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    hasMap: business.mapsUrl,
    sameAs: [business.instagram.url],
    areaServed: ["Kabupaten Kediri", "Kota Kediri"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
