export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Servly",
    "url": "https://servly.app",
    "logo": "https://servly.app/favicon.png",
    "image": "https://servly.app/og.png",
    "description": "The world's first framework-agnostic design system platform. Build UI components visually, publish to a central registry, and render them in React, Vue, Svelte, Angular, or Solid with full TypeScript support.",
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
      "https://twitter.com/servly_app",
      "https://linkedin.com/company/servlyapp",
      "https://github.com/servlyapp"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}