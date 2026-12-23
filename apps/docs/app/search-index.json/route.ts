import { components, guides } from '@/lib/catalog';
import { searchExamples } from '@/lib/search-examples';
import { fabExamples } from '@/lib/fab-examples';
import { guideFile, ownerOf, pageSource, parts, splitGuide } from '@/lib/content';
import { propData } from '@/ui/api-reference/data';
import type { SearchEntry } from '@/ui/docs-search/results';

export const dynamic = 'force-static';

function searchable(source: string) {
  return source
    .replace(/\]\([^)]+\)/g, ']')
    .replace(/<!--.*?-->/gs, '')
    .replace(/[|`#*]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function GET() {
  const entries: SearchEntry[] = [
    {
      group: 'Guides',
      title: 'Getting started',
      href: '/getting-started/',
      text: 'Installation npm pnpm yarn bun React Next.js setup',
    },
    {
      group: 'Guides',
      title: 'Theme builder',
      href: '/theming/',
      text: 'Create a palette from a seed color. Export CSS and TypeScript.',
    },
  ];
  const api = propData();

  for (const item of components) {
    const { body } = splitGuide(item.slug);

    entries.push({
      group: 'Components',
      title: item.name,
      href: `/components/${item.slug}/`,
      text: searchable(`${item.description} ${body}`),
    });
  }

  for (const [slug, examples] of Object.entries({ search: searchExamples, fab: fabExamples })) {
    for (const { id, title, description } of examples) {
      entries.push({ group: 'Examples', title, href: `/components/${slug}/#${id}`, text: description });
    }
  }

  for (const guide of guides) {
    entries.push({
      group: 'Guides',
      title: guide.name,
      href: `/guides/${guide.slug}/`,
      text: searchable(pageSource(guideFile(guide.slug))),
    });
  }

  for (const part of parts) {
    const source = pageSource(`slots/${part.slug}.md`);
    const href = `/slots/${part.slug}/`;
    const [intro = '', styles] = source.split('<!-- customization-contract:start -->');

    entries.push({ group: 'Slots', title: `${part.name} slots`, href, text: searchable(intro) });

    if (styles) {
      entries.push({
        group: 'Design tokens',
        title: `${part.name} classes and tokens`,
        href: `${href}#css-customization`,
        text: searchable(styles),
      });
    }

    const owner = ownerOf(part.file);

    if (owner !== 'theme-provider') {
      for (const prop of api[part.name]!) {
        entries.push({
          group: 'API',
          title: `${part.name}.${prop.name}`,
          href: `/components/${owner}/api/#${part.slug}-${prop.name}`,
          text: `${prop.type} ${prop.description}`,
        });
      }
    }
  }

  return Response.json(entries);
}
