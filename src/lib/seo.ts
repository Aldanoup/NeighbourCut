import { businessConfig } from "@/lib/business";

export const siteConfig = {
  name: businessConfig.name,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.neighbourcut.ca",
  title: `${businessConfig.name} | Premium Lawn Cutting in ${businessConfig.serviceFocus.city}`,
  description: `Owner-operated lawn mowing, edging, blowing, and bagging service in ${businessConfig.serviceFocus.city} and ${businessConfig.serviceFocus.region} areas.`
};

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: businessConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    areaServed: [
      ...businessConfig.serviceAreas.actualServed,
      ...businessConfig.serviceAreas.priority
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mississauga",
      addressRegion: "ON",
      addressCountry: "CA"
    },
    priceRange: "$$",
    makesOffer: businessConfig.services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title
      }
    }))
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
