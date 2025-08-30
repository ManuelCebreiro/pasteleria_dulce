export interface StructuredDataProps {
  data: object;
}

export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

export { StructuredData };

// Datos estructurados para la organización
export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Pastelería Dulce",
  "description": "Pastelería artesanal especializada en pasteles, tartas y postres únicos hechos con ingredientes frescos y mucho amor.",
  "url": "https://dulceencanto.com",
  "logo": "https://dulceencanto.com/logo.png",
  "image": "https://dulceencanto.com/og-image.jpg",
  "telephone": "+52-55-1234-5678",
  "email": "info@dulceencanto.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle de los Dulces 123",
    "addressLocality": "Ciudad de México",
    "addressRegion": "CDMX",
    "postalCode": "06000",
    "addressCountry": "MX"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "19.4326",
    "longitude": "-99.1332"
  },
  "openingHours": [
    "Mo-Fr 08:00-20:00",
    "Sa 09:00-21:00",
    "Su 10:00-18:00"
  ],
  "priceRange": "$$",
  "servesCuisine": "Desserts",
  "foundingDate": "2010",
  "sameAs": [
    "https://www.facebook.com/dulceencanto",
    "https://www.instagram.com/dulceencanto",
    "https://www.twitter.com/dulceencanto"
  ]
};

// Datos estructurados para productos
export const createProductStructuredData = (product: {
  id: string;
  title: string;
  description: string;
  price: string;
  imageSrc: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": product.title,
  "description": product.description,
  "image": product.imageSrc,
  "sku": product.id,
  "brand": {
    "@type": "Brand",
    "name": "Pastelería Dulce"
  },
  "offers": {
    "@type": "Offer",
    "price": product.price.replace('$', ''),
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Pastelería Dulce"
    }
  },
  "category": "Bakery Products"
});

// Datos estructurados para breadcrumbs
export const createBreadcrumbStructuredData = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});