// Establish cascade-layer order before any library import, including the bootstrap stylesheet.
import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { InitColorSchemeScript } from '@flaut-travel/react-md3e/init-color-scheme-script';

export const metadata: Metadata = {
  title: 'react-md3e development fixture',
  description: 'Package consumption and streaming checks for react-md3e.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* A fixed nonce is fixture-only; production applications supply a per-response nonce. */}
        <InitColorSchemeScript storageKey="md3e-fixture-mode" nonce="md3e-fixture-nonce" />
        {children}
      </body>
    </html>
  );
}
