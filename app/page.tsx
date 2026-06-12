import { Site } from "@/components/site";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    image: `${siteConfig.url}/images/hero-service.png`,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "150–5000 zł",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ul. Przemysłowa 12",
      addressLocality: siteConfig.city,
      postalCode: siteConfig.postalCode,
      addressCountry: "PL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.latitude,
      longitude: siteConfig.coordinates.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "17:00",
      },
    ],
    areaServed: siteConfig.city,
    sameAs: [siteConfig.instagram, siteConfig.telegram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi serwisu samochodowego",
      itemListElement: [
        "Diagnostyka komputerowa",
        "Przeglądy i serwis okresowy",
        "Naprawa silnika",
        "Naprawa zawieszenia",
        "Elektryka samochodowa",
        "Serwis opon",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Site />
    </>
  );
}
