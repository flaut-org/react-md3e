'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog } from '@flaut-travel/react-md3e';
import { Icon } from '@/ui/icon';
import { recentPages, remember, search } from './results';
import type { SearchEntry } from './results';
import styles from './search.module.css';

function HighlightedTitle({ title, query }: { title: string; query: string }) {
  const start = title.toLowerCase().indexOf(query.toLowerCase());
  const end = start + query.length;

  if (!query || start === -1) {
    return title;
  }

  return (
    <>
      {title.slice(0, start)}
      <mark>{title.slice(start, end)}</mark>
      {title.slice(end)}
    </>
  );
}

const icons: Record<string, string> = {
  'Components': 'widgets',
  'Guides': 'menu_book',
  'Slots': 'dashboard_customize',
  'Design tokens': 'palette',
  'API': 'code',
  'Recent': 'history',
};

export function DocsSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchEntry[]>();
  const [failed, setFailed] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const router = useRouter();
  const results = useMemo(() => search(index ?? [], query, recent), [index, query, recent]);

  const show = useCallback(() => {
    setQuery('');
    setActive(0);
    setRecent(recentPages());
    setFailed(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k' &&
        !event.altKey &&
        !event.defaultPrevented &&
        (open || !document.querySelector('[aria-modal="true"]:not([hidden])'))
      ) {
        event.preventDefault();

        if (open) {
          field.current?.select();
        } else {
          show();
        }
      }
    }

    window.addEventListener('keydown', shortcut);

    return () => window.removeEventListener('keydown', shortcut);
  }, [open, show]);

  useEffect(() => {
    if (!open || index || failed) {
      return undefined;
    }

    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_DOCS_BASE_PATH || ''}/search-index.json`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(response.statusText);
        }

        const data: SearchEntry[] = await response.json();

        setIndex(data);
      } catch {
        if (!controller.signal.aborted) {
          setFailed(true);
        }
      }
    }

    load();

    return () => controller.abort();
  }, [open, index, failed]);

  function select(entry: SearchEntry) {
    remember(entry);
    setOpen(false);
    router.push(entry.href);
  }

  function updateQuery(value: string) {
    setQuery(value);
    setActive(0);
    list.current?.scrollTo(0, 0);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const row = results[active];

    if (!row || event.nativeEvent.isComposing) {
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      select(row.entry);
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();

      const offset = event.key === 'ArrowDown' ? 1 : -1;
      const next = (active + offset + results.length) % results.length;

      setActive(next);
      document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' });
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={show}
      >
        <Icon name="search" size={18} />
        <span className={styles.label}>Search docs...</span>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>
      <Dialog
        role="dialog"
        open={open}
        fullWidth
        initialFocus={field}
        onClose={() => setOpen(false)}
        slotProps={{
          container: { className: styles.viewport },
          paper: { 'aria-label': 'Search documentation', 'className': styles.panel },
        }}
      >
        <div className={styles.field}>
          <Icon name="search" size={24} />
          <input
            ref={field}
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-label="Search documentation"
            autoComplete="off"
            spellCheck={false}
            aria-expanded
            aria-autocomplete="list"
            aria-controls={id}
            aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
            placeholder="Search docs..."
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                updateQuery('');
                field.current?.focus();
              }}
            >
              <Icon name="cancel" />
            </button>
          )}
          <button type="button" aria-label="Close search" onClick={() => setOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className={styles.results} ref={list}>
          <div role="listbox" id={id} aria-label="Search results">
            {results.map(({ group, entry }, position) => (
              <div key={`${group}-${entry.href}-${entry.title}`} role="presentation">
                {results[position - 1]?.group !== group && (
                  <div className={styles.group} role="presentation">
                    {group}
                  </div>
                )}
                <button
                  className={styles.row}
                  id={`${id}-${position}`}
                  role="option"
                  aria-selected={position === active}
                  type="button"
                  tabIndex={-1}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(entry)}
                  onPointerMove={() => setActive(position)}
                >
                  <Icon name={icons[group] ?? 'description'} />
                  <span>
                    <HighlightedTitle title={entry.title} query={query.trim()} />
                    <small>{entry.href.slice(1).replace(/\/$/, '').replaceAll('/', ' / ')}</small>
                  </span>
                  {position === active && <Icon name="keyboard_return" size={18} />}
                </button>
              </div>
            ))}
          </div>
          <div role="status">
            {failed && (
              <div className={styles.empty}>
                Could not load search.
                <button
                  type="button"
                  onClick={() => {
                    setFailed(false);
                    field.current?.focus();
                  }}
                >
                  Try again
                </button>
              </div>
            )}
            {!failed && !index && <div className={styles.empty}>Loading search…</div>}
            {index && !results.length && (
              <div className={styles.empty}>
                <Icon name="search_off" size={36} />
                No results for “{query.trim()}”<small>Try another component, prop, or design token.</small>
              </div>
            )}
            {results.length > 0 && <span className="visually-hidden">{results.length} results</span>}
          </div>
        </div>
        <div className={styles.hints} aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Open
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </Dialog>
    </>
  );
}
