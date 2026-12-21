'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { RouterLink as Link } from '@/ui/router-link';
import { Button, Chip, SearchBar } from '@flaut-travel/react-md3e';
import { categories } from '@/lib/catalog';
import type { ComponentInfo } from '@/lib/catalog';
import { Icon } from '@/ui/icon';
import styles from './catalog.module.css';

interface CatalogCard extends ComponentInfo {
  preview: ReactNode;
}

export function Catalog({ cards }: { cards: CatalogCard[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const keywords = query.toLowerCase().trim().split(/\s+/);
  const results = cards.filter((card) => {
    const text = [card.slug.replaceAll('-', ' '), card.name, card.category, card.description].join(' ').toLowerCase();

    return (category === 'All' || category === card.category) && keywords.every((word) => text.includes(word));
  });

  return (
    <main className={styles.catalog} id="main">
      <header className={styles.intro}>
        <div>
          <h1>Components</h1>
          <p>Explore live examples, API references, and styling options for Material 3 Expressive.</p>
        </div>
        <div className={styles.search}>
          <SearchBar
            label="Find a component"
            placeholder="Find a component"
            fullWidth
            value={query}
            onChange={(_event, value) => setQuery(value)}
          />
        </div>
      </header>
      <div className={styles.filters}>
        <div className={styles.categories} role="group" aria-label="Filter by category">
          {['All', ...categories].map((name) => (
            <Chip
              key={name}
              kind="filter"
              shape="expressive"
              label={name}
              selected={category === name}
              onSelectedChange={(_event, selected) => setCategory(selected ? name : 'All')}
            />
          ))}
        </div>
        <span className={styles.count} role="status">
          {results.length} {results.length === 1 ? 'guide' : 'guides'}
        </span>
      </div>
      {results.length ? (
        <div className={styles.grid}>
          {results.map(({ slug, name, description, preview }) => (
            <article key={slug} className={styles.tile}>
              <div className={styles.art} data-family={slug} inert aria-hidden="true">
                {preview}
              </div>
              <div className={styles.caption}>
                <h2>
                  <Link href={`/components/${slug}/`} prefetch={false}>
                    {name}
                    <Icon name="arrow_forward" size={20} />
                  </Link>
                </h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <Icon name="search_off" size={40} />
          <h2>No matching components</h2>
          <p>Try a different name or category.</p>
          <Button
            variant="tonal"
            slotProps={{
              root: {
                onClick: () => {
                  setQuery('');
                  setCategory('All');
                },
              },
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </main>
  );
}
