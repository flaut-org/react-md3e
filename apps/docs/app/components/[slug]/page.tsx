import { notFound } from 'next/navigation';
import { components } from '@/lib/catalog';
import { ComponentGuide } from '@/ui/component-guide';

export function generateStaticParams() {
  return components.map(({ slug }) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = components.find((component) => component.slug === slug);

  return { title: item?.name, description: item?.description };
}

export default async function ComponentPage({ params }: PageProps) {
  const { slug } = await params;
  const item = components.find((component) => component.slug === slug);

  if (!item) {
    notFound();
  }

  return <ComponentGuide item={item} tab="examples" />;
}
