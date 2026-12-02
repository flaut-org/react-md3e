'use client';

import { useCallback, useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ThemeProvider } from '@flaut-travel/react-md3e';
import type { Theme } from '@flaut-travel/react-md3e';

function ThemeRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-client-root="" />;
}

export function ThemeSlotDemo({ theme }: { readonly theme: Theme }) {
  const [mounted, setMounted] = useState(true);
  const [clicks, setClicks] = useState(0);
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const rootRef = useCallback((element: HTMLDivElement | null) => {
    setNode(element);

    return () => setNode(null);
  }, []);

  return (
    <section aria-label="Client slot composition">
      <button type="button" onClick={() => setMounted(!mounted)}>
        Toggle root
      </button>
      <p data-testid="root-ref-state">{node?.id ?? 'detached'}</p>
      <p data-testid="root-click-count">{clicks}</p>
      {mounted && (
        <ThemeProvider
          theme={theme}
          colorScheme="light"
          slots={{ root: ThemeRoot }}
          slotProps={{
            root: {
              'id': 'client-slot-theme',
              'className': 'fixture-card',
              'ref': rootRef,
              'onClick': () => setClicks((value) => value + 1),
              'data-testid': 'client-slot-theme',
            },
          }}
        >
          <button type="button">Slot action</button>
        </ThemeProvider>
      )}
    </section>
  );
}
