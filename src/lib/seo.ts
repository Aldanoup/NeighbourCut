export const siteConfig = {
  name: "NeighbourCut",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.neighbourcut.ca",
  title: "NeighbourCut | Premium Lawn Cutting in Mississauga",
  description:
    "Owner-operated lawn mowing, edging, blowing, and bagging service in Mississauga and nearby GTA areas."
};

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: "NeighbourCut",
    url: siteConfig.url,
    description: siteConfig.description,
    areaServed: [
      "Mississauga",
      "Meadowvale",
      "Streetsville",
      "Erin Mills",
      "Lisgar",
      "Central Mississauga",
      "Brampton",
      "Etobicoke",
      "Oakville"
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mississauga",
      addressRegion: "ON",
      addressCountry: "CA"
    },
    priceRange: "$$",
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Lawn mowing"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Lawn edging"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Blowing, bagging, and light cleanup"
        }
      }
    ]
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
