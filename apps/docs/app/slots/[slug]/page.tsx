import { RouterLink as Link } from '@/ui/router-link';
import { notFound } from 'next/navigation';
import { components, repo } from '@/lib/catalog';
import { ownerOf, parts, pageSource, sections } from '@/lib/content';
import { DocumentLayout } from '@/ui/document-layout';
import { MarkdownArticle } from '@/ui/markdown';
import { Icon } from '@/ui/icon';
import styles from '@/ui/guide.module.css';

export function generateStaticParams() {
  return parts.map(({ slug }) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function partFor(params: PageProps['params']) {
  const { slug } = await params;
  const part = parts.find((item) => item.slug === slug);

  if (!part) {
    notFound();
  }

  return part;
}

export async function generateMetadata({ params }: PageProps) {
  const { name } = await partFor(params);

  return {
    title: `${name} slots`,
    description: `Native elements, slot props, CSS classes, and customization options for ${name}.`,
  };
}

export default async function SlotsPage({ params }: PageProps) {
  const part = await partFor(params);
  const owner = ownerOf(part.file);
  const family = components.find((item) => item.slug === owner);
  const file = `slots/${part.slug}.md`;
  const source = pageSource(file);
  const isTheme = owner === 'theme-provider';
  const guide = isTheme ? '/guides/theming/' : `/components/${owner}/`;
  const api = isTheme ? `${guide}#themeprovider-slots` : `${guide}api/#${part.slug}-props`;
  const customization = isTheme ? '#css-customization' : `${guide}customization/#${part.name.toLowerCase()}`;

  return (
    <DocumentLayout
      previous={{ href: guide, title: family?.name ?? 'Theming' }}
      next={{ href: '/guides/slots/', title: 'All slots' }}
      headings={[{ id: 'slots', title: 'Overview' }, ...sections(source).filter((h) => h.depth === 2)]}
    >
      <header className={styles.intro} id="slots">
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/guides/slots/">Slots</Link>
          <Icon name="chevron_right" size={16} />
          <Link href={guide}>{family?.name ?? 'Theming'}</Link>
          <Icon name="chevron_right" size={16} />
          <span aria-current="page">{part.name} slots</span>
        </nav>
        <h1>{part.name} slots</h1>
        <div className={styles.resources}>
          <Link href={api}>
            <Icon name="description" size={16} />
            {isTheme ? 'ThemeProvider API' : 'API reference'}
          </Link>
          <Link href={customization}>
            <Icon name="tune" size={16} />
            Classes and tokens
          </Link>
          <a href={`${repo}/blob/main/${part.file}`}>
            <Icon name="code" size={16} />
            Source code
          </a>
        </div>
      </header>
      <MarkdownArticle source={source} file={file} />
    </DocumentLayout>
  );
}
