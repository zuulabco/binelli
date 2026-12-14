import { site } from "@/content/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // İçerik yalnızca kendi veri dosyalarımızdan gelir; "<" kaçırılarak script kapanışı engellenir.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const abs = (path: string) => `${site.url}${path}`;

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export const villaLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": abs("/#villa"),
  name: site.name,
  slogan: site.slogan,
  description: site.description,
  url: site.url,
  telephone: site.phone.e164,
  ...(site.email ? { email: site.email } : {}),
  image: ["/opengraph-image.jpg", "/images/villa/gunduz-bahce.jpg", "/images/villa/havadan-bahce.jpg", "/images/villa/gece-bahce.jpg"].map(abs),
  hasMap: site.mapsUrl,
  amenityFeature: ["Bahçe", "Şömine"].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  address: {
    "@type": "PostalAddress",
    ...(site.address.street ? { streetAddress: site.address.street } : {}),
    postalCode: site.address.postalCode,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  checkinTime: site.checkIn,
  checkoutTime: site.checkOut,
  sameAs: [site.instagram.url, site.mapsUrl],
  numberOfRooms: 5,
  availableLanguage: ["tr"],
  containedInPlace: { "@type": "Place", name: "Bolu" },
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#site"),
  name: site.name,
  url: site.url,
  inLanguage: "tr-TR",
  publisher: { "@id": abs("/#villa") },
};
