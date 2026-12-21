import { readFileSync } from 'node:fs';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
import { components, guides, repo } from './catalog';

const docsRoot = path.resolve(process.cwd(), '../../docs');

export function readDocument(file: string) {
  return readFileSync(path.join(docsRoot, file), 'utf8');
}

const inventory: { name: string; file: string; document: string }[] = JSON.parse(readDocument('slots/components.json'));

export const parts = inventory.map((entry) => ({ ...entry, slug: path.basename(entry.document, '.md') }));

const families: Record<string, string> = {
  'extended-fab': 'fab',
  'fab-menu': 'fab',
  'radio-group': 'radio',
  'range-calendar': 'calendar',
  'date-field': 'date-pickers',
  'date-range-field': 'date-pickers',
  'date-picker': 'date-pickers',
  'date-range-picker': 'date-pickers',
  'navigation-bar': 'navigation',
  'navigation-rail': 'navigation',
  'navigation-drawer': 'navigation',
  'navigation-item': 'navigation',
};

export function ownerOf(file: string) {
  const owner = file.split('/')[4]!;

  return families[owner] ?? owner;
}

export function getParts(slug: string) {
  return parts.filter((part) => ownerOf(part.file) === slug);
}

export function guideFile(slug: string) {
  return slug === 'slots' ? 'slots/README.md' : `${slug}.md`;
}

export function sections(source: string) {
  const names = new GithubSlugger();
  const result: { id: string; title: string; line: number; depth: number }[] = [];
  let fenced = false;

  source.split('\n').forEach((line, i) => {
    if (/^\s*```/.test(line)) {
      fenced = !fenced;
    }

    const match = /^(#{2,6}) +(.+)/.exec(line);

    if (match && !fenced) {
      const title = match[2]!.replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

      result.push({ id: names.slug(title), title, line: i + 1, depth: match[1]!.length });
    }
  });

  return result;
}

export function pageSource(file: string) {
  return readDocument(file)
    .replace(/^# [^\n]+\n/, '')
    .trim();
}

export function splitGuide(slug: string) {
  const file = `components/${slug}.md`;
  const [body = '', reference = ''] = pageSource(file).split('<!-- customization-contract:start -->');
  const customization = reference
    .split('<!-- customization-contract:end -->')[0]!
    .replace(/^.*?(?=^### )/ms, '')
    .trim();

  return { file, body: body.trim(), customization };
}

export function documentUrl(file: string, href: string) {
  if (!href || /^(?:[a-z]+:|\/\/)/i.test(href)) {
    return href;
  }

  const [relative, anchor] = href.split('#');
  const key = relative ? path.posix.join(path.posix.dirname(file), relative) : file;
  const hash = anchor ? `#${anchor}` : '';
  const guide = guides.find((g) => guideFile(g.slug) === key);

  if (guide) {
    return `/guides/${guide.slug}/${hash}`;
  }

  const part = parts.find((item) => item.document === `docs/${key}`);

  if (part) {
    return `/slots/${part.slug}/${hash}`;
  }

  const family = components.find((item) => key === `components/${item.slug}.md`);

  if (family) {
    const route = `/components/${family.slug}/`;

    if (anchor === 'css-customization') {
      return `${route}customization/`;
    }

    if (family.slug === 'button' && anchor) {
      return `${route}api/${hash}`;
    }

    return route + hash;
  }

  if (key === '../README.md' && anchor === 'component-support') {
    return '/components/';
  }

  if (key === 'customization-classes.md' && !anchor) {
    return '/guides/slots/#inventory-and-migration-targets';
  }

  const original = path.posix.join('docs', key);

  return `${repo}/${original.endsWith('/') ? 'tree' : 'blob'}/main/${original}${hash}`;
}
