export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Rekeni",
    "url": "https://servly.app",
    "logo": "https://servly.app/favicon.png",
    "image": "https://servly.app/og.png",
    "description": "Next-generation hardware for smart spaces. Relays, meters, hubs, and sensors controlled from one cloud portal with live MQTT, energy insights, and secure remote access.",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Organization",
      "name": "Rekeni",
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
      "name": "Rekeni",      "logo": {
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