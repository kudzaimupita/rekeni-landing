export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Servly",
    "url": "https://servly.app",
    "logo": "https://servly.app/favicon.png",
    "image": "https://servly.app/og.png",
    "description": "AI-powered visual development platform for building production-ready web applications",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Organization",
      "name": "Servly",
      "url": "https://servly.app",
      "logo": {
        "@type": "ImageObject",
        "url": "https://servly.app/favicon.png",
        "width": 512,
        "height": 512
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "Servly",
      "logo": {
        "@type": "ImageObject",
        "url": "https://servly.app/favicon.png",
        "width": 512,
        "height": 512
      }
    },
    "sameAs": [
      "https://twitter.com/servly",
      "https://linkedin.com/company/servly"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}