// Run after npm run build. Inspect the HTML a crawler receives without running the SPA.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { buildSearchIndex, searchEntries } from '../src/data/searchIndex';
import { pageUrl, PUBLIC_PAGE_PATHS } from '../src/lib/siteSeo';

const dist = new URL('../dist/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dist), 'utf8');
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.deepEqual(sitemap, PUBLIC_PAGE_PATHS.map(pageUrl));
const titles = new Set<string>();
const home = read('index.html');

for (const path of PUBLIC_PAGE_PATHS) {
  const html = path === '/' ? home : read(path.slice(1) + '.html');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title on ${path}`);
  titles.add(title);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
  assert.ok(html.includes(`rel="canonical" href="${pageUrl(path)}"`), path);
  assert.match(html, /name="viewport" content="width=device-width/);
  assert.match(html, /name="description" content="[^"]+"/);
  assert.doesNotMatch(html, /name="(?:robots|googlebot)"[^>]*noindex/i);
  const scripts = [...html.matchAll(/type="application\/ld\+json">([^<]+)<\/script>/g)];
  assert.ok(scripts.length, path);
  for (const [, json] of scripts) JSON.parse(json);
  for (const [, photo] of html.matchAll(/srcset="\/mobile\/([^"]+)"/gi)) {
    assert.ok(existsSync(new URL('mobile/' + photo, dist)), photo);
  }
  if (path === '/' || path.startsWith('/experiences')) {
    const firstPhoto = html.match(/<main\b[\s\S]*?srcset="(\/mobile\/[^"]+)"/i)?.[1];
    assert.ok(firstPhoto && html.includes(`rel="preload" as="image" href="${firstPhoto}"`), path);
  }
}

const entries = buildSearchIndex();
const targets = {
  wildinn: '/', 'wild inn': '/', 'kabini safari': '/experiences/kabini',
  BRT: '/experiences/brt', 'brt safari': '/experiences/brt',
  madhumalai: '/experiences/masinagudi', mudumalai: '/experiences/masinagudi',
};
for (const [query, path] of Object.entries(targets)) {
  assert.equal(searchEntries(entries, query)[0]?.to, path, query);
  assert.ok(home.includes(`href="${path}"`), path);
  const html = path === '/' ? home : read(path.slice(1) + '.html');
  const body = html.split('<main')[1].split('</main>')[0].replace(/<[^>]+>/g, '');
  assert.ok(body.toLowerCase().includes(query.toLowerCase()), query);
}
for (const slug of ['brt', 'anamalai']) {
  const html = read(`experiences/${slug}.html`);
  assert.match(html, /Coming Soon/);
  assert.doesNotMatch(html, /View details for /);
}
console.log(`Passed ${sitemap.length} SEO page checks and ${Object.keys(targets).length} query checks`);
