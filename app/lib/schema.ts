// app/lib/schema.ts
export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": "https://www.steamingdetail.com/#business",
  name: "Steaming Detail",
  description:
    "Mobile interior detailing and headlight restoration serving Skagit and Whatcom counties with dry steam technology, deep extraction, and pet hair removal.",
  url: "https://www.steamingdetail.com",
  logo: "https://www.steamingdetail.com/logo.png",
  image: "https://www.steamingdetail.com/logo.png",
  telephone: "+1-360-746-4182",
  email: "steaming-detail@outlook.com",
  priceRange: "$125-$300",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Burlington",
    addressRegion: "WA",
    postalCode: "98233",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Skagit County, WA" },
    { "@type": "AdministrativeArea", name: "Whatcom County, WA" },
    { "@type": "City", name: "Mount Vernon, WA" },
    { "@type": "City", name: "Burlington, WA" },
    { "@type": "City", name: "Sedro-Woolley, WA" },
    { "@type": "City", name: "Anacortes, WA" },
    { "@type": "City", name: "Bellingham, WA" },
    { "@type": "City", name: "Ferndale, WA" },
    { "@type": "City", name: "Deming, WA" },
    { "@type": "City", name: "Blaine, WA" },
    { "@type": "City", name: "Concrete, WA" },
  ],
  sameAs: ["https://www.facebook.com/profile.php?id=61578110882010"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mobile Detailing & Restoration Services",
    itemListElement: [
      {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 225,
          maxPrice: 300,
          priceCurrency: "USD",
        },
        itemOffered: {
          "@type": "Service",
          name: "Interior Deep Clean",
          description: "Steam, extraction, stain removal, and full interior reset.",
        },
      },
      {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 125,
          maxPrice: 150,
          priceCurrency: "USD",
        },
        itemOffered: {
          "@type": "Service",
          name: "Maintenance Touch-Up",
          description: "Interior refresh for well-kept vehicles.",
        },
      },
      {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: 75,
          priceCurrency: "USD",
        },
        itemOffered: {
          "@type": "Service",
          name: "Headlight Restoration",
          description:
            "Restores cloudy or oxidized headlights to improve visibility and appearance.",
        },
      },
    ],
  },
};