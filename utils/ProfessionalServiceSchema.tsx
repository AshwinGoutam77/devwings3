// components/schemas/ProfessionalServiceSchema.tsx
export default function ProfessionalServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://devwings.com/#localbusiness",
    "name": "Devwings",
    "url": "https://devwings.com/",
    "description": "Devwings builds scalable web, mobile, AI, ecommerce, and custom software solutions for startups, businesses, and teams. 200+ solutions delivered. 18 years of experience.",
    "telephone": "+918619410788",
    "email": "info@devwings.com",
    "parentOrganization": {
      "@id": "https://devwings.com/#organization"
    },
    "sameAs": [
      "https://www.instagram.com/devwings_digital/",
      "https://twitter.com/devwingsdigital",
      "https://www.linkedin.com/company/devwings",
      "https://www.facebook.com/devwings.digital/",
      "https://in.pinterest.com/devwings_digital/"
    ],
    "areaServed": {
      "@type": "Country",
      "name": "India"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}