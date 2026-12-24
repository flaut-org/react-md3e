import { RouterLink as Link } from '@/ui/router-link';
import type { ComponentInfo } from '@/lib/catalog';
import { components, repo } from '@/lib/catalog';
import { getParts, sections, splitGuide } from '@/lib/content';
import { searchExamples } from '@/lib/search-examples';
import { fabExamples } from '@/lib/fab-examples';
import { Preview } from '@/app/components/catalog/preview';
import { DocumentLayout } from './document-layout';
import { MarkdownArticle } from './markdown';
import { ApiReference } from './api-reference';
import { ButtonExamples } from './button-examples';
import { SearchExamples } from './search-examples';
import { FabExamples } from './fab-examples';
import { Icon } from './icon';
import { Customization } from './customization';
import { Accessibility } from './accessibility';
import styles from './guide.module.css';

export const tabs = ['Examples', 'API', 'Customization', 'Accessibility'];

function partLinks(slug: string) {
  return (
    <div className={styles.parts}>
      {getParts(slug).map((part) => (
        <Link key={part.slug} href={`/slots/${part.slug}/`}>
          {part.name} slots <Icon name="arrow_forward" size={16} />
        </Link>
      ))}
    </div>
  );
}

function destination(index: number) {
  const item = components[index];

  if (!item) {
    return index < 0
      ? { href: '/getting-started/', title: 'Getting started' }
      : { href: '/theming/', title: 'Theme builder' };
  }

  return { title: item.name, href: `/components/${item.slug}/` };
}

const buttonHeadings = [
  { id: 'overview', title: 'Usage' },
  { id: 'variants', title: 'Variants' },
  { id: 'sizes', title: 'Sizes' },
  { id: 'shapes', title: 'Shapes' },
  { id: 'icons', title: 'Icons' },
  { id: 'toggle-buttons', title: 'Toggle buttons' },
  { id: 'loading', title: 'Loading' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'accessibility', title: 'Accessibility', href: '/components/button/accessibility/' },
];

function contents(slug: string, tab: string, body: string, customization: string) {
  if (tab === 'customization') {
    return [{ id: 'customization', title: 'CSS customization' }, ...sections(customization)];
  }

  if (tab === 'api') {
    return [
      { id: 'import', title: 'Import' },
      { id: 'props', title: 'Props' },
      { id: 'slots', title: 'Slots' },
      ...(slug === 'button' ? sections(body).filter((h) => h.depth === 2) : []),
    ];
  }

  if (tab === 'accessibility') {
    return [
      { id: 'accessibility', title: 'Accessibility' },
      { id: 'resources', title: 'Resources' },
    ];
  }

  return slug === 'button'
    ? buttonHeadings
    : [
        { id: 'live-preview', title: 'Live preview' },
        ...(slug === 'fab' ? fabExamples.map(({ id, title }) => ({ id, title })) : []),
        ...(slug === 'search' ? searchExamples.map(({ id, title }) => ({ id, title })) : []),
        ...sections(body).filter((h) => h.depth === 2),
      ];
}

export function ComponentGuide({ item, tab }: { item: ComponentInfo; tab: string }) {
  const { name, category, slug, description } = item;
  const index = components.findIndex((entry) => entry.slug === slug);
  const { file, body, customization } = splitGuide(slug);
  const base = `/components/${slug}/`;
  const source = getParts(slug).find((part) => part.name === name)?.file;
  const material = body.match(/https:\/\/m3\.material\.io\/components\/[\w-]+/)?.[0];
  const headings = contents(slug, tab, body, customization);

  return (
    <DocumentLayout headings={headings} previous={destination(index - 1)} next={destination(index + 1)}>
      <header className={styles.intro} id="overview">
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/components/">Components</Link>
          <Icon name="chevron_right" size={16} />
          {category}
          <Icon name="chevron_right" size={16} />
          <span aria-current="page">{name}</span>
        </nav>
        <h1>{name}</h1>
        <p>{description}</p>
        <div className={styles.resources}>
          {material && (
            <a href={`${material}/overview`}>
              <Icon name="open_in_new" size={16} />
              Material Design guidelines
            </a>
          )}
          {source && (
            <a href={`${repo}/blob/main/${source}`}>
              <Icon name="code" size={16} />
              Source code
            </a>
          )}
          <Link href={`${base}api/`}>
            <Icon name="description" size={16} />
            API reference
          </Link>
        </div>
      </header>
      <nav className={styles.tabs} aria-label={`${name} documentation`}>
        {tabs.map((label) => {
          const key = label.toLowerCase();

          return (
            <Link
              key={label}
              prefetch={false}
              href={key === 'examples' ? base : `${base}${key}/`}
              aria-current={tab === key ? 'page' : undefined}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      {tab === 'examples' &&
        (slug === 'button' ? (
          <ButtonExamples />
        ) : (
          <>
            <section className={styles.demo} data-example={slug} aria-labelledby="live-preview">
              <h2 id="live-preview">Live preview</h2>
              <div>
                <Preview slug={slug} />
              </div>
            </section>
            {slug === 'fab' && <FabExamples />}
            {slug === 'search' && <SearchExamples />}
            <MarkdownArticle file={file} source={body} />
          </>
        ))}
      {tab === 'api' && (
        <>
          <ApiReference slug={slug} />
          <section className="prose">
            <h2 id="slots">Slots</h2>
            <p>Choose a part to see its native element, supported attributes, and overrides.</p>
            {partLinks(slug)}
          </section>
          {slug === 'button' && <MarkdownArticle file={file} source={body} />}
        </>
      )}
      {tab === 'customization' && <Customization slug={slug} />}
      {tab === 'accessibility' && <Accessibility slug={slug} />}
    </DocumentLayout>
  );
}
