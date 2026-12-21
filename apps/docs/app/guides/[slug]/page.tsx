import { RouterLink as Link } from '@/ui/router-link';
import { notFound } from 'next/navigation';
import { guides, repo } from '@/lib/catalog';
import { guideFile, pageSource, sections } from '@/lib/content';
import { DocumentLayout } from '@/ui/document-layout';
import { Icon } from '@/ui/icon';
import { MarkdownArticle } from '@/ui/markdown';
import styles from '@/ui/guide.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

function guideFor(slug: string) {
  const guide = guides.find((entry) => entry.slug === slug);

  if (!guide) {
    notFound();
  }

  return guide;
}

export async function generateMetadata({ params }: PageProps) {
  const { name, description } = guideFor((await params).slug);

  return { title: name, description };
}

function destination(index: number) {
  const guide = guides[index];

  if (!guide) {
    return index < 0 ? { href: '/guides/', title: 'All guides' } : { href: '/components/', title: 'Components' };
  }

  return { href: `/guides/${guide.slug}/`, title: guide.name };
}

export default async function GuidePage({ params }: PageProps) {
  const guide = guideFor((await params).slug);
  const index = guides.indexOf(guide);
  const file = guideFile(guide.slug);
  const source = pageSource(file);
  const headings = sections(source).filter(({ depth }) => depth === 2);

  return (
    <DocumentLayout headings={headings} previous={destination(index - 1)} next={destination(index + 1)}>
      <header className={styles.intro}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/guides/">Guides</Link>
          <Icon name="chevron_right" size={16} />
          <span aria-current="page">{guide.name}</span>
        </nav>
        <h1>{guide.name}</h1>
        <div className={styles.resources}>
          {guide.slug === 'theming' && (
            <Link href="/theming/">
              <Icon name="palette" size={16} /> Theme builder
            </Link>
          )}
          <a href={`${repo}/blob/main/docs/${file}`}>
            <Icon name="open_in_new" size={16} /> View on GitHub
          </a>
        </div>
      </header>
      <MarkdownArticle source={source} file={file} />
    </DocumentLayout>
  );
}
