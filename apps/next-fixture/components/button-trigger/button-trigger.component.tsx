'use client';

import type { ComponentPropsWithRef } from 'react';
import { Button } from '@flaut-travel/react-md3e/button';

/** Consumer adapter for primitive-native props crossing an RSC trigger boundary. */
export function ButtonTrigger({ children, disabled = false, ...nativeProps }: ComponentPropsWithRef<'button'>) {
  return (
    <Button disabled={disabled} slotProps={{ root: nativeProps }}>
      {children}
    </Button>
  );
}
