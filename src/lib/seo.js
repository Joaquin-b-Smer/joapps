import rawConfig from '../data/seo-routes.json';

export const SITE_URL = rawConfig.siteUrl;
export const SEO_ROUTES = rawConfig.routes;

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function resolveRouteFromPath(pathname) {
  const norm = normalizePath(pathname).toLowerCase();
  for (const route of SEO_ROUTES) {
    if (normalizePath(route.esPath).toLowerCase() === norm) {
      return { route, lang: route.id === 'home' ? null : 'es' };
    }
    if (normalizePath(route.enPath).toLowerCase() === norm) {
      return { route, lang: 'en' };
    }
  }
  return { route: SEO_ROUTES[0], lang: norm.startsWith('/en') ? 'en' : null };
}

export function getRoutePath(route, lang) {
  return lang === 'en' ? route.enPath : route.esPath;
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, hreflang) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function buildJsonLd(route, lang) {
  const copy = route[lang] || route.es;
  const canonicalPath = getRoutePath(route, lang);
  const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;
  const langSuffix = lang === 'en' ? '/en' : '';

  const graph = [
    {
      '@type': 'Organization',
      name: 'JoApps',
      url: SITE_URL,
      logo: `${SITE_URL}/assets/JoApps_logo_transparente.png`,
      sameAs: ['https://www.instagram.com/joapps.app/'],
    },
    {
      '@type': 'WebSite',
      name: 'JoApps',
      url: canonicalUrl,
      inLanguage: lang,
      description: copy.description,
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
    {
      '@type': 'WebApplication',
      name: 'PDFNauta by JoApps',
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      url: `https://pdfnauta.joapps.com.ar${langSuffix}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
    {
      '@type': 'WebApplication',
      name: 'StemNauta by JoApps',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      url: `https://stemnauta.joapps.com.ar${langSuffix}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
    {
      '@type': 'WebApplication',
      name: 'ConverNauta by JoApps',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      url: `https://convernauta.joapps.com.ar${langSuffix}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
    {
      '@type': 'WebApplication',
      name: 'VeriNauta by JoApps',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      url: 'https://verinauta.joapps.com.ar/',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
    {
      '@type': 'WebApplication',
      name: 'VozNauta by JoApps',
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      url: `https://voznauta.joapps.com.ar${langSuffix}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
    {
      '@type': 'WebApplication',
      name: 'ModiNauta by JoApps',
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      url: `https://modinauta.joapps.com.ar${langSuffix}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'JoApps', url: SITE_URL },
    },
  ];

  if (copy.faqs && copy.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyRouteSeoToHead(route, lang) {
  if (typeof document === 'undefined') return;
  const copy = route[lang] || route.es;
  const canonicalPath = getRoutePath(route, lang);
  const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;
  const esUrl = `${SITE_URL}${route.esPath === '/' ? '' : route.esPath}`;
  const enUrl = `${SITE_URL}${route.enPath}`;
  const ogImage = `${SITE_URL}/og-cover.png`;

  document.title = copy.title;
  document.documentElement.lang = lang;

  upsertMeta('name', 'description', copy.description);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'JoApps');
  upsertMeta('property', 'og:title', copy.title);
  upsertMeta('property', 'og:description', copy.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('property', 'og:locale', lang === 'es' ? 'es_AR' : 'en_US');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', copy.title);
  upsertMeta('name', 'twitter:description', copy.description);
  upsertMeta('name', 'twitter:image', ogImage);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', esUrl, 'es');
  upsertLink('alternate', enUrl, 'en');
  upsertLink('alternate', esUrl, 'x-default');

  let script = document.getElementById('joapps-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'joapps-jsonld';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(buildJsonLd(route, lang));
}
