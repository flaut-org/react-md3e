import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const out = path.resolve('out');
const prefix = process.env.DOCS_BASE_PATH || '';
const origin = 'https://docs.example';
const pages = new Map();
const errors = new Set();

for (const file of globSync('**/*.html', { cwd: out })) {
  const html = readFileSync(path.join(out, file), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  const route = `/${file.replace(/index\.html$/, '')}`;
  const ids = Array.from(html.matchAll(/ id="([^"]+)"/g), (entry) => entry[1]);
  const links = Array.from(html.matchAll(/<a\b[^>]* href="([^"]+)"/g), (entry) => entry[1]);

  if (ids.length !== new Set(ids).size) {
    errors.add(`${route}: duplicate IDs: ${ids.filter((id, i) => ids.indexOf(id) !== i).join(', ')}`);
  }

  pages.set(route, { ids: new Set(ids), links });
}

function checkLink(href, from) {
  const url = new URL(href, origin + prefix + from);

  if (url.origin !== origin) {
    return;
  }

  if (!url.pathname.startsWith(`${prefix}/`)) {
    errors.add(`${from}: link outside base path: ${href}`);

    return;
  }

  const route = url.pathname.slice(prefix.length);

  if (route === '/notices.txt' && existsSync(path.join(out, 'notices.txt'))) {
    return;
  }

  const page = pages.get(route);

  if (!page) {
    errors.add(`${from}: missing page ${route}`);
  } else if (url.hash && !page.ids.has(decodeURIComponent(url.hash.slice(1)))) {
    errors.add(`${from}: missing section ${route}${url.hash}`);
  }
}

for (const [route, page] of pages) {
  for (const href of page.links) {
    checkLink(href, route);
  }
}

const entries = JSON.parse(readFileSync(path.join(out, 'search-index.json'), 'utf8'));

for (const { href } of entries) {
  checkLink(prefix + href, '/search-index.json');
}

const families = readdirSync('../../docs/components').filter((name) => name.endsWith('.md'));

for (const file of families) {
  const slug = path.basename(file, '.md');

  for (const suffix of ['', 'api/', 'customization/', 'accessibility/']) {
    const route = `/components/${slug}/${suffix}`;

    assert.ok(pages.has(route), `Missing ${route}. Update the documentation catalog.`);
  }
}

const parts = JSON.parse(readFileSync('../../docs/slots/components.json', 'utf8'));

for (const part of parts) {
  const route = `/slots/${path.basename(part.document, '.md')}/`;

  assert.ok(pages.has(route), `Missing ${route}`);
}

assert.ok(existsSync(path.join(out, '_next/static')), 'Missing Next.js assets.');
assert.equal(errors.size, 0, [...errors].join('\n'));
process.stdout.write(
  `Checked ${families.length} guides, ${parts.length} slot pages, and ${entries.length} search targets.\n`,
);
