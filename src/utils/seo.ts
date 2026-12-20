import { SITE_INFO } from '../data/siteData';
import { CitySeoPage, CITIES } from '../data/citiesData';

export interface PageSeoConfig {
  title: string;
  description: string;
  route: string;
  breadcrumbs?: { name: string; route: string }[];
  faqs?: { question: string; answer: string }[];
  city?: CitySeoPage;
}

function setMetaTag(selector: string, attribute: string, value: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) el.setAttribute('property', match[1]);
    } else if (selector.includes('name=')) {
      const match = selector.match(/name="([^"]+)"/);
      if (match) el.setAttribute('name', match[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

export function applyPageSeo(config: PageSeoConfig) {
  document.title = config.title;
  setMetaTag('meta[name="description"]', 'content', config.description);
  setMetaTag('meta[property="og:title"]', 'content', config.title);
  setMetaTag('meta[property="og:description"]', 'content', config.description);
  setMetaTag('meta[name="twitter:title"]', 'content', config.title);
  setMetaTag('meta[name="twitter:description"]', 'content', config.description);

  const canonicalUrl = `${window.location.origin}${config.route === '/' ? '' : config.route}`;
  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;
  setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'RoofingContractor',
      '@id': `${window.location.origin}/#business`,
      name: SITE_INFO.legalName,
      alternateName: SITE_INFO.brandName,
      description: config.description,
      url: canonicalUrl,
      telephone: '+33698154365',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_INFO.streetAddress,
        postalCode: SITE_INFO.postalCode,
        addressLocality: SITE_INFO.city,
        addressRegion: 'Île-de-France',
        addressCountry: 'FR',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '19:30',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        reviewCount: '19',
        bestRating: '5',
      },
      areaServed: config.city
        ? {
            '@type': 'City',
            name: config.city.name,
            address: {
              '@type': 'PostalAddress',
              postalCode: config.city.postalCode,
              addressCountry: 'FR',
            },
          }
        : CITIES.map((c) => ({
            '@type': 'City',
            name: c.name,
          })),
      priceRange: 'Devis gratuit',
    },
  ];

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: config.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${window.location.origin}${b.route === '/' ? '' : b.route}`,
      })),
    });
  }

  if (config.faqs && config.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: config.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const scriptId = 'vmason-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
