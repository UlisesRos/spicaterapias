export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://spicaterapias.com.ar/#organization",
    name: "Spica Terapias",
    description:
      "Espacio de desarrollo integral y terapias holísticas complementarias en Rosario, Argentina.",
    url: "https://spicaterapias.com.ar",
    telephone: "+5493416870630",
    email: "spica.terapiascomplementarias@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rosario",
      addressRegion: "Santa Fe",
      addressCountry: "AR",
    },
    sameAs: [
      "https://www.facebook.com/spicaterapias",
      "https://www.instagram.com/spicaterapias",
    ],
    priceRange: "$$",
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Silvana Fernández",
    jobTitle: "Terapeuta Holística",
    worksFor: {
      "@id": "https://spicaterapias.com.ar/#organization",
    },
    url: "https://spicaterapias.com.ar/nosotros",
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Spica Terapias",
    url: "https://spicaterapias.com.ar",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate:
          "https://spicaterapias.com.ar/blog?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };
}
