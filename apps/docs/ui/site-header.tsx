'use client';

import { Menu, MenuItem, SideSheet } from '@flaut-travel/react-md3e';
import type { ColorSchemePreference } from '@flaut-travel/react-md3e';
import { RouterLink as Link } from '@/ui/router-link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { repo, npmPackage } from '@/lib/catalog';
import { Icon } from './icon';
import { Sidebar } from './sidebar';
import { DocsSearch } from './docs-search';
import styles from './navigation.module.css';

const routes = [
  ['Overview', '/'],
  ['Components', '/components/'],
  ['Theming', '/theming/'],
  ['Guides', '/guides/'],
] as const;

function Wordmark() {
  return (
    <Link href="/" className={styles.brand} aria-label="react-md3e home">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="8.5" cy="8.5" r="6.5" fill="var(--md-sys-color-primary)" />
        <path d="M17 8.5a6.5 6.5 0 1 1 13 0V15H17Z" fill="var(--md-sys-color-tertiary-container)" />
        <path d="M2 17h13v6.5a6.5 6.5 0 1 1-13 0Z" fill="var(--md-sys-color-secondary-container)" />
        <rect x="17" y="17" width="13" height="13" rx="4" fill="var(--md-sys-color-primary-container)" />
      </svg>
      react-md3e
    </Link>
  );
}

function setMode(mode: ColorSchemePreference) {
  const root = document.documentElement;

  root.dataset.colorScheme = mode;
  root.style.colorScheme = mode === 'system' ? 'light dark' : mode;

  try {
    localStorage.setItem('react-md3e-docs-mode', mode);
  } catch {
    return false;
  }

  return true;
}

function ColorMode() {
  const [choice, setChoice] = useState('system');

  return (
    <Menu
      placement="bottom-end"
      onOpenChange={(open) => {
        if (open) {
          setChoice(document.documentElement.dataset.colorScheme || 'system');
        }
      }}
      trigger={
        <button type="button" aria-label="Color scheme" title="Color scheme" className={styles.action}>
          <span className={styles.light}>
            <Icon name="light_mode" />
          </span>
          <span className={styles.dark}>
            <Icon name="dark_mode" />
          </span>
        </button>
      }
    >
      {(['light', 'dark', 'system'] as const).map((mode) => (
        <MenuItem
          key={mode}
          leading={<Icon name={mode === 'system' ? 'settings_brightness' : `${mode}_mode`} />}
          trailing={choice === mode ? <Icon name="check" /> : null}
          onClick={() => {
            setMode(mode);
            setChoice(mode);
          }}
        >
          {mode[0]!.toUpperCase() + mode.slice(1)}
        </MenuItem>
      ))}
    </Menu>
  );
}

export function SiteHeader({ version }: { version: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.start}>
          <SideSheet
            anchor="start"
            open={open}
            onOpenChange={setOpen}
            header="Documentation"
            slotProps={{ paper: { 'aria-label': 'Site navigation' } }}
            trigger={
              <button type="button" aria-label="Open navigation" className={styles.mobileMenu}>
                <Icon name="menu" size={24} />
              </button>
            }
          >
            <nav aria-label="Mobile navigation" className={styles.mobileLinks}>
              {routes.map(([title, href]) => (
                <Link onClick={close} key={href} href={href}>
                  {title}
                </Link>
              ))}
            </nav>
            <Sidebar close={close} />
          </SideSheet>
          <Wordmark />
          <div className={styles.version}>
            <Menu
              placement="bottom-start"
              trigger={
                <button type="button" aria-label={`v${version} release links`}>
                  v{version}
                  <Icon name="keyboard_arrow_down" size={16} />
                </button>
              }
            >
              <MenuItem
                href={`${repo}/releases/tag/%40flaut-travel%2Freact-md3e%40${version}`}
                leading={<Icon name="new_releases" />}
              >
                v{version}
              </MenuItem>
              <MenuItem href={`${repo}/releases`}>All releases</MenuItem>
              <MenuItem href={`${npmPackage}?activeTab=versions`}>Versions on npm</MenuItem>
            </Menu>
          </div>
          <nav aria-label="Main navigation" className={styles.links}>
            {routes.map(([title, href]) => {
              const current =
                href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(href) ||
                    (href === '/components/' && pathname.startsWith('/slots/')) ||
                    (href === '/guides/' && pathname === '/getting-started/');

              return (
                <Link aria-current={current ? 'page' : undefined} key={href} href={href}>
                  {title}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className={styles.actions}>
          <DocsSearch />
          <Link
            className={styles.action}
            href="/theming/"
            title="Interactive theme builder"
            aria-label="Customize theme"
          >
            <Icon name="palette" />
          </Link>
          <ColorMode />
          <a href={repo} aria-label="GitHub repository" className={styles.github}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
