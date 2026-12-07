'use client';

import { useRef, useState } from 'react';
import { Breadcrumbs, Button } from '@flaut-travel/react-md3e';

export function BreadcrumbsDemo({ children }: { readonly children: React.ReactNode }) {
  const [counts, setCounts] = useState({ activations: 0, actions: 0, submissions: 0 });
  const linkRef = useRef<HTMLAnchorElement>(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setCounts((value) => ({ ...value, submissions: value.submissions + 1 }));
      }}
    >
      <Breadcrumbs
        slotProps={{
          root: { 'aria-label': 'Interactive hierarchy', 'data-testid': 'interactive-breadcrumbs' },
          item: (state) => ({ 'data-index': state.index, 'data-last': state.last }),
        }}
      >
        <Button
          variant="text"
          href="#breadcrumb-destination"
          slotProps={{
            root: {
              'data-testid': 'breadcrumb-interactive-link',
              'ref': linkRef,
              'onClick': () => {
                setCounts((value) => ({ ...value, activations: value.activations + 1 }));
              },
            },
          }}
        >
          Plan a trip
        </Button>
        {children}
      </Breadcrumbs>
      <Breadcrumbs slotProps={{ root: { 'aria-label': 'Action hierarchy', 'data-testid': 'action-breadcrumbs' } }}>
        <Button
          variant="text"
          slotProps={{
            root: {
              'data-testid': 'breadcrumb-action',
              'onClick': () => {
                setCounts((value) => ({ ...value, actions: value.actions + 1 }));
              },
            },
          }}
        >
          Choose destination
        </Button>
        <Button
          variant="text"
          disabled
          slotProps={{
            root: {
              'data-testid': 'breadcrumb-disabled-action',
              'onClick': () => {
                setCounts((value) => ({ ...value, actions: value.actions + 1 }));
              },
            },
          }}
        >
          Unavailable action
        </Button>
        <Button
          variant="text"
          href="#breadcrumb-destination"
          disabled
          slotProps={{
            root: {
              'data-testid': 'breadcrumb-disabled-link',
              'onClick': () => {
                setCounts((value) => ({ ...value, activations: value.activations + 1 }));
              },
            },
          }}
        >
          Unavailable route
        </Button>
        <span aria-current="page">Current page</span>
      </Breadcrumbs>
      <output data-testid="breadcrumb-counts">
        {counts.activations} navigations, {counts.submissions} submissions
      </output>
      <output data-testid="breadcrumb-actions">
        {counts.actions} actions, {counts.submissions} submissions
      </output>
    </form>
  );
}
