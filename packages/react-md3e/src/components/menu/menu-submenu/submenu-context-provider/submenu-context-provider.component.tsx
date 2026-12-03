'use client';

import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { MenuContext } from '../../contexts/menu.context';
import type { MenuDensity, MenuVariant } from '../../menu.types';

interface SubmenuContextProviderProps {
  readonly children?: ReactNode;
  readonly variant: MenuVariant;
  readonly density: MenuDensity;
  readonly disabled: boolean;
}

/** Keep inherited menu configuration stable independently of consumer slot callbacks. */
export function SubmenuContextProvider({ children, variant, density, disabled }: SubmenuContextProviderProps) {
  const value = useMemo(() => ({ variant, density, disabled }), [variant, density, disabled]);

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}
