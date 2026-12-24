import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App, { loadPublicPages } from '../src/App';
import { getPageHead, pageUrl, PUBLIC_PAGE_PATHS } from '../src/lib/siteSeo';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const headSlot = /<!-- page-seo:start -->[\s\S]*?<!-- page-seo:end -->/;
const rootSlot = '<div id="root"></div>';

if (!headSlot.test(template) || !template.includes(rootSlot)) {
  throw new Error('Missing page SEO or React root placeholder in dist/index.html');
}

// Resolve route modules before rendering so the HTML contains visible page content.
const publicPages = await loadPublicPages();

function renderHead(pathname: string) {
  const { title, canonical, meta, schemas } = getPageHead(pathname);
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      {canonical && <link data-page-seo="" rel="canonical" href={canonical} />}
      {meta.map((attributes, index) => <meta key={index} data-page-seo="" {...attributes} />)}
      {schemas.map((schema, index) => (
        <script
          key={index}
          data-page-seo=""
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}
    </>,
  );
}

async function writePage(pathname: string, prerender = true) {
  let root = rootSlot;
  if (prerender) {
    const markup = renderToString(
      <StaticRouter location={pathname}>
        <App publicPages={publicPages} />
      </StaticRouter>,
    );
    if (markup.includes('<!--$!-->')) throw new Error(`Could not prerender ${pathname}`);
    root = `<div id="root" data-prerender-path="${pathname}">${markup}</div>`;
  }

  const file = new URL(pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`, dist);
  await mkdir(new URL('.', file), { recursive: true });
  await writeFile(file, template.replace(headSlot, () => renderHead(pathname)).replace(rootSlot, () => root));
}

for (const path of PUBLIC_PAGE_PATHS) await writePage(path);
await writePage('/404');
await writePage('/admin', false);

const locations = PUBLIC_PAGE_PATHS.map(path => `  <url><loc>${pageUrl(path)}</loc></url>`);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations,
  '</urlset>',
  '',
].join('\n');
await writeFile(new URL('sitemap.xml', dist), sitemap);
console.log(`[prerender] wrote ${PUBLIC_PAGE_PATHS.length} public HTML pages and sitemap.xml`);
