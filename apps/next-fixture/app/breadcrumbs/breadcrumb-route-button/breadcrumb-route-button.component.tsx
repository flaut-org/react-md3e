'use client';

import NextLink from 'next/link';
import type { ReactNode } from 'react';
import { Button } from '@flaut-travel/react-md3e';

/** Next's routing function stays inside the consumer's interactive client boundary. */
export function BreadcrumbRouteButton({ href, children }: { readonly href: string; readonly children: ReactNode }) {
  return (
    <Button variant="text" href={href} slots={{ root: NextLink }}>
      {children}
    </Button>
  );
}
