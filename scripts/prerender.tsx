import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App, { loadPublicPages } from '../src/App';
import { heroPoster, backwatersPoster, footerPhoto, mobileMedia } from '../src/components/ResponsivePhoto';
import { COMING_SOON, DESTINATIONS } from '../src/data/destinationsData';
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

// Resize local assets only in the build output. Keep the original files for wide screens.
const heroByPath = new Map<string, string>([
  ['/', heroPoster],
  ['/experiences', DESTINATIONS[0].heroImage],
]);
for (const destination of [...DESTINATIONS, ...COMING_SOON]) {
  heroByPath.set(`/experiences/${destination.id}`, destination.heroImage);
}
const photos = new Set([backwatersPoster, footerPhoto, ...heroByPath.values()]);
if (!ffmpeg) throw new Error('ffmpeg-static is required to build mobile photos');
for (const photo of photos) {
  const output = new URL(`mobile${photo}`, dist);
  await mkdir(new URL('.', output), { recursive: true });
  // Portrait photos already have enough height for tall screens at a smaller width.
  const width = photo === heroPoster ? '1120' : 'if(gt(ih,iw),768,960)';
  execFileSync(ffmpeg, [
    '-hide_banner', '-loglevel', 'error', '-nostdin', '-y',
    '-i', fileURLToPath(new URL(photo.slice(1), dist)),
    '-vf', `scale='min(iw,${width})':-2:flags=lanczos`,
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '72', '-compression_level', '6', fileURLToPath(output),
  ]);
}

function renderHead(pathname: string) {
  const { title, canonical, meta, schemas } = getPageHead(pathname);
  const hero = heroByPath.get(pathname);
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      {hero && <link rel="preload" as="image" href={`/mobile${hero}`} media={mobileMedia} fetchPriority="high" />}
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
