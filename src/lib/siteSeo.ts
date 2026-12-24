import { COMING_SOON, DESTINATIONS } from '../data/destinationsData';

const SITE_ORIGIN = 'https://wildinn.in';
const SITE_NAME = 'Wild Inn';
const ALTERNATE_NAME = 'WildInn';
const SITE_LANGUAGE = 'en-IN';
const DEFAULT_IMAGE = '/img/pexels-best-safari-insights-2159031159-35751549.webp';
const SCHEMA_CONTEXT = 'https://schema.org';

type Page = {
  name: string;
  title: string;
  description: string;
  image?: string;
  destination?: boolean;
};

type MetaTag = ({ name: string } | { property: string }) & { content: string };

type PageHead = {
  title: string;
  canonical?: string;
  meta: MetaTag[];
  schemas: Record<string, unknown>[];
};

const homePage = {
  name: SITE_NAME,
  title: 'Wild Inn | Kabini Safari Packages & South India Jungle Stays',
  description: 'Plan a wildlife holiday with Wild Inn. Compare Kabini safari packages, Bandipur forest stays and Masinagudi retreats near Mudumalai Tiger Reserve.',
};

const pages = new Map<string, Page>(Object.entries({
  '/': homePage,
  '/experiences': {
    name: 'Experiences',
    title: 'Wildlife Safari Packages in India & Kenya',
    description: 'Compare Wild Inn safari packages in Kabini, Bandipur, Masinagudi and beyond. See available wildlife tours and discover upcoming destinations such as BRT Tiger Reserve.',
  },
  '/about': {
    name: 'About',
    title: 'About Our Safari Guides',
    description: 'Learn how Wild Inn plans guided wildlife safaris with local trackers, naturalists and lodge partners.',
  },
  '/contact': {
    name: 'Contact',
    title: 'Contact Us to Plan a Safari',
    description: 'Ask Wild Inn about safari dates, stays, and custom wildlife itineraries in Kabini, Bandipur, Masinagudi and other destinations.',
  },
  '/reels': {
    name: 'Reels',
    title: 'Wildlife Safari Reels',
    description: 'Watch short films from Wild Inn safaris in Kabini, Bandipur, Masinagudi and other wildlife destinations.',
  },
}));

for (const destination of DESTINATIONS) {
  pages.set(`/experiences/${destination.id}`, {
    name: destination.name,
    title: destination.pageTitle ?? `${destination.name} Safari Packages`,
    description: destination.description,
    image: destination.heroImage,
    destination: true,
  });
}

for (const destination of COMING_SOON) {
  pages.set(`/experiences/${destination.id}`, {
    name: destination.name,
    title: destination.pageTitle ?? `${destination.name} Safari in ${destination.region}`,
    description: `${destination.description} Wild Inn packages for this reserve are coming soon.`,
    image: destination.heroImage,
    destination: true,
  });
}

export const PUBLIC_PAGE_PATHS = [...pages.keys()];

export function pageUrl(pathname: string): string {
  return `${SITE_ORIGIN}${pathname}`;
}

const organizationId = pageUrl('/#organization');
const websiteId = pageUrl('/#website');

const homeSchemas = [{
  '@context': SCHEMA_CONTEXT,
  '@graph': [
    {
      '@type': 'TravelAgency',
      '@id': organizationId,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAME,
      url: pageUrl('/'),
      description: homePage.description,
      logo: pageUrl('/wild-inn-logo.webp'),
      sameAs: ['https://www.instagram.com/wild.inn_/'],
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Karnataka' },
        { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
        { '@type': 'Country', name: 'India' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+918525911685',
        contactType: 'customer service',
        email: 'support@wildinn.com',
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAME,
      url: pageUrl('/'),
      publisher: { '@id': organizationId },
      inLanguage: SITE_LANGUAGE,
    },
    {
      '@type': 'WebPage',
      '@id': pageUrl('/#webpage'),
      name: homePage.title,
      url: pageUrl('/'),
      description: homePage.description,
      about: { '@id': organizationId },
      isPartOf: { '@id': websiteId },
      inLanguage: SITE_LANGUAGE,
    },
  ],
}];

function pageSchemas(path: string, page: Page, image: string): PageHead['schemas'] {
  if (path === '/') return homeSchemas;

  const crumbs = [{ name: 'Home', item: pageUrl('/') }];
  if (page.destination) crumbs.push({ name: 'Experiences', item: pageUrl('/experiences') });
  crumbs.push({ name: page.name, item: pageUrl(path) });

  const schemas: PageHead['schemas'] = [{
    '@context': SCHEMA_CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      ...crumb,
    })),
  }];
  if (page.destination) {
    schemas.push({
      '@context': SCHEMA_CONTEXT,
      '@type': 'WebPage',
      '@id': pageUrl(path + '#webpage'),
      name: page.title,
      url: pageUrl(path),
      description: page.description,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': websiteId },
      publisher: { '@id': organizationId, '@type': 'TravelAgency', name: SITE_NAME, url: pageUrl('/') },
      mainEntity: {
        '@type': 'TouristDestination',
        name: page.name,
        url: pageUrl(path),
        image,
      },
    });
  }
  return schemas;
}

export function getPageHead(pathname: string): PageHead {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = pages.get(path);
  if (!page) {
    return {
      title: path === '/admin' ? 'Admin | Wild Inn' : 'Page Not Found | Wild Inn',
      meta: [{ name: 'robots', content: 'noindex' }],
      schemas: [],
    };
  }

  const title = path === '/' ? page.title : `${page.title} | ${SITE_NAME}`;
  const canonical = pageUrl(path);
  const { description } = page;
  const image = pageUrl(page.image ?? DEFAULT_IMAGE);
  const imageAlt = page.image ? page.name : 'A tiger standing on a rock beside forest water';
  return {
    title,
    canonical,
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: 'max-image-preview:large' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: image },
      { property: 'og:image:alt', content: imageAlt },
      { property: 'og:locale', content: SITE_LANGUAGE.replace('-', '_') },
      { property: 'og:site_name', content: SITE_NAME },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    schemas: pageSchemas(path, page, image),
  };
}
