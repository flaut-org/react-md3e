import { components } from '@/lib/catalog';
import { Catalog } from './catalog/catalog';
import { Preview } from './catalog/preview';

export const metadata = {
  title: 'Components',
  description: 'Browse Material 3 Expressive React components and find live examples, props, and styling options.',
};

export default function ComponentsPage() {
  const cards = components.map((component) => ({
    ...component,
    preview: <Preview slug={component.slug} compact />,
  }));

  return <Catalog cards={cards} />;
}
