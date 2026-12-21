import { notFound } from 'next/navigation';
import { components } from '@/lib/catalog';
import { ComponentGuide, tabs } from '@/ui/component-guide';

export function generateStaticParams() {
  return components.flatMap(({ slug }) => tabs.slice(1).map((tab) => ({ slug, tab: tab.toLowerCase() })));
}

interface PageProps {
  params: Promise<{ slug: string; tab: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug, tab } = await params;
  const item = components.find((component) => component.slug === slug);

  return {
    title: `${item?.name} · ${tabs.find((label) => label.toLowerCase() === tab)}`,
    description: item?.description,
  };
}

export default async function ComponentSection({ params }: PageProps) {
  const { slug, tab } = await params;
  const item = components.find((component) => component.slug === slug);

  if (!item || !tabs.slice(1).some((label) => label.toLowerCase() === tab)) {
    notFound();
  }

  return <ComponentGuide item={item} tab={tab} />;
}
