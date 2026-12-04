'use client';

import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Link } from '@flaut-travel/react-md3e/link';

function RouteLink({
  destination,
  children,
  ...props
}: Omit<ComponentPropsWithRef<'a'>, 'href'> & { destination: string }) {
  return (
    <a {...props} href={destination}>
      {children}
    </a>
  );
}

export function LinkDemo() {
  const [activations, setActivations] = useState(0);
  const [actions, setActions] = useState(0);
  const [submissions, setSubmissions] = useState(0);

  return (
    <form
      className="link-demo"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmissions((value) => value + 1);
      }}
    >
      <Link
        slotProps={{
          root: {
            'href': '#link-destination',
            'data-testid': 'link-native',
            'ref': (node) => {
              node?.setAttribute('data-ref-tag', node.tagName);
            },
            'onClick': () => setActivations((value) => value + 1),
          },
        }}
      >
        Native navigation
      </Link>
      <Link
        component="button"
        underline="hover"
        slotProps={{ root: { 'data-testid': 'link-button', 'onClick': () => setActions((value) => value + 1) } }}
      >
        Show route details
      </Link>
      <Link
        component="button"
        slotProps={{ root: { disabled: true, onClick: () => setActions((value) => value + 1) } }}
      >
        Unavailable action
      </Link>
      <Link
        component={RouteLink}
        slotProps={{
          root: {
            'destination': '#link-destination',
            'data-testid': 'link-custom',
            'target': '_self',
            'rel': 'author',
            'ref': (node) => {
              node?.setAttribute('data-ref-tag', node.tagName);
            },
          },
        }}
      >
        Custom routing adapter
      </Link>
      <Link component="button" variant="headlineSmall" slotProps={{ root: { 'data-testid': 'link-variant-button' } }}>
        Expressive action text
      </Link>
      <p data-testid="link-counts">
        {activations} navigation, {actions} actions, {submissions} submissions
      </p>
    </form>
  );
}
