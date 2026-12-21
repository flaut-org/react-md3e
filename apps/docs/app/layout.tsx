import './globals.css';
import './prose.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import '@fontsource-variable/roboto-flex';
import '@fontsource-variable/jetbrains-mono';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { RouterLink as Link } from '@/ui/router-link';
import { InitColorSchemeScript, ThemeProvider } from '@flaut-travel/react-md3e';
import { version } from '@flaut-travel/react-md3e/package.json';
import { npmPackage, repo } from '@/lib/catalog';
import { SiteHeader } from '@/ui/site-header';

export const metadata: Metadata = {
  title: { default: 'react-md3e — Material Design 3 Expressive for React', template: '%s · react-md3e' },
  description:
    'Explore Material 3 Expressive React components, live examples, accessible interactions, and build-time CSS.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript storageKey="react-md3e-docs-mode" />
        <ThemeProvider colorScheme="inherit" slotProps={{ root: { className: 'site' } }}>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <SiteHeader version={version} />
          {children}
          <footer className="footer">
            <div>
              <div>
                <strong>react-md3e</strong> <code>v{version}</code>
                <p>
                  Open-source Material Design 3 Expressive components for React ·{' '}
                  <a href={`${repo}/blob/main/LICENSE`}>MIT License</a> ·{' '}
                  <a href={`${process.env.NEXT_PUBLIC_DOCS_BASE_PATH}/notices.txt`}>Third-party notices</a>
                </p>
              </div>
              <nav aria-label="Footer">
                <Link href="/getting-started/">Getting started</Link>
                <Link href="/components/">Components</Link>
                <a href={repo}>GitHub</a>
                <a href={npmPackage}>npm</a>
              </nav>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
