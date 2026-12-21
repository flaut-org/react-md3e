import { RouterLink as Link } from '@/ui/router-link';
import { Shape } from '@flaut-travel/react-md3e/shape';
import { guides } from '@/lib/catalog';
import { DocumentLayout } from '@/ui/document-layout';
import { Icon } from '@/ui/icon';
import shared from '@/ui/guide.module.css';
import styles from './guides.module.css';

export const metadata = {
  title: 'Guides',
  description: 'Set up react-md3e, style components, and use the library in a React application.',
};

const headings = [
  { id: 'overview', title: 'Overview' },
  ...guides.map(({ slug, name }) => ({ id: slug, title: name })),
];

export default function GuidesPage() {
  return (
    <DocumentLayout headings={headings}>
      <header id="overview" className={shared.intro}>
        <h1>Guides</h1>
        <p>{metadata.description}</p>
      </header>
      <div className={styles.featured}>
        <Link href="/getting-started/">
          <Shape variant="cookie9Sided" color="primary" size="medium">
            <Icon name="rocket_launch" size={32} />
          </Shape>
          <h2>
            Getting started <Icon name="arrow_forward" />
          </h2>
          <p>Install the package and render your first button.</p>
        </Link>
        <Link href="/theming/">
          <Shape variant="fan" color="tertiary" size="medium">
            <Icon name="palette" size={32} />
          </Shape>
          <h2>
            Theme builder <Icon name="arrow_forward" />
          </h2>
          <p>Preview a color scheme and export it as TypeScript or CSS.</p>
        </Link>
      </div>
      <ul className={styles.list}>
        {guides.map(({ slug, icon, name, description }) => (
          <li key={slug} id={slug}>
            <Link href={`/guides/${slug}/`} prefetch={false}>
              <Icon name={icon} size={24} />
              <div>
                <h2>{name}</h2>
                <p>{description}</p>
              </div>
              <Icon name="chevron_right" />
            </Link>
          </li>
        ))}
      </ul>
    </DocumentLayout>
  );
}
