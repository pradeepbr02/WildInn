import { COMING_SOON, DESTINATIONS } from '../data/destinationsData';

const SITE_ORIGIN = 'https://wildinn.in';
const SITE_NAME = 'Wild Inn';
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

const pages = new Map<string, Page>(Object.entries({
  '/': {
    name: SITE_NAME,
    title: 'Wild Inn | Kabini Safaris & Wildlife Tours in India',
    description: 'Plan a wildlife safari with Wild Inn. Explore Kabini safari packages, forest stays in Bandipur and Masinagudi, and upcoming experiences in BRT Tiger Reserve.',
  },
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
    title: destination.id === 'kabini' ? 'Kabini Safari Packages in Karnataka' : `${destination.name} Safari Packages`,
    description: destination.description,
    image: destination.heroImage,
    destination: true,
  });
}

for (const destination of COMING_SOON) {
  pages.set(`/experiences/${destination.id}`, {
    name: destination.name,
    title: `${destination.name} Safari in ${destination.region}`,
    description: `${destination.description} Wild Inn packages for this reserve are coming soon.`,
    image: destination.heroImage,
    destination: true,
  });
}

export const PUBLIC_PAGE_PATHS = [...pages.keys()];

export function pageUrl(pathname: string): string {
  return `${SITE_ORIGIN}${pathname}`;
}

const homeSchemas = [
  {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Organization',
    '@id': pageUrl('/#organization'),
    name: SITE_NAME,
    url: pageUrl('/'),
    logo: pageUrl('/wild-inn-logo.webp'),
    sameAs: ['https://www.instagram.com/wild.inn_/'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+918525911685',
      contactType: 'customer service',
      email: 'support@wildinn.com',
    },
  },
  {
    '@context': SCHEMA_CONTEXT,
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'WildInn',
    url: pageUrl('/'),
    publisher: { '@id': pageUrl('/#organization') },
  },
];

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
      '@type': 'TouristDestination',
      name: page.name,
      url: pageUrl(path),
      description: page.description,
      image,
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
  return {
    title,
    canonical,
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: image },
      { property: 'og:site_name', content: SITE_NAME },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    schemas: pageSchemas(path, page, image),
  };
}
