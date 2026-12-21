'use client';

import { RouterLink as Link } from '@/ui/router-link';
import { usePathname } from 'next/navigation';
import { categories, components, guides } from '@/lib/catalog';
import { Icon } from './icon';
import styles from './navigation.module.css';

export function Sidebar({ close }: { close?: () => void }) {
  const pathname = usePathname();
  const active = components.find(({ slug }) => pathname.startsWith(`/components/${slug}/`));

  return (
    <nav aria-label="Documentation navigation" className={styles.sidebar}>
      <Link
        onClick={() => close?.()}
        href="/getting-started/"
        aria-current={pathname === '/getting-started/' ? 'page' : undefined}
      >
        <Icon name="rocket_launch" size={18} /> Getting started
      </Link>
      <h2>Components</h2>
      {categories.map((category) => (
        <details key={category} open={active?.category === category}>
          <summary>
            {category}
            <Icon name="expand_more" size={18} />
          </summary>
          {components
            .filter((item) => item.category === category)
            .map((item) => (
              <Link
                key={item.slug}
                href={`/components/${item.slug}/`}
                prefetch={false}
                onClick={() => close?.()}
                aria-current={active === item ? 'page' : undefined}
              >
                {item.slug === 'fab' ? 'Floating Action Button' : item.name}
              </Link>
            ))}
        </details>
      ))}
      <h2>System</h2>
      <Link href="/theming/" onClick={() => close?.()} aria-current={pathname === '/theming/' ? 'page' : undefined}>
        Theme builder
      </Link>
      <Link
        href="/guides/customization/"
        onClick={() => close?.()}
        aria-current={pathname === '/guides/customization/' ? 'page' : undefined}
      >
        Customization
      </Link>
      <details open={pathname.startsWith('/guides/')}>
        <summary>
          Guides
          <Icon name="expand_more" size={18} />
        </summary>
        <Link href="/guides/" onClick={() => close?.()} aria-current={pathname === '/guides/' ? 'page' : undefined}>
          All guides
        </Link>
        {guides
          .filter((guide) => guide.slug !== 'customization')
          .map((guide) => (
            <Link
              key={guide.slug}
              onClick={() => close?.()}
              prefetch={false}
              href={`/guides/${guide.slug}/`}
              aria-current={pathname === `/guides/${guide.slug}/` ? 'page' : undefined}
            >
              {guide.name}
            </Link>
          ))}
      </details>
    </nav>
  );
}
