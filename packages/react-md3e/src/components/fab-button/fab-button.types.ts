import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import type { SlotProps } from '../../internal/slots/slots.types';
import type { FabAppearance, FabSize } from '../fab/fab.types';

interface Appearance extends FabAppearance {
  readonly children: ReactNode;
  readonly size?: FabSize;
  readonly startIcon?: ReactNode;
  readonly iconOnly?: boolean;
  readonly extended?: boolean;
  readonly rootComponent?: ElementType | undefined;
  readonly rootProps?: SlotProps<'button'> | SlotProps<'a'> | undefined;
  readonly iconComponent?: ElementType | undefined;
  readonly iconProps?: SlotProps<'span'> | undefined;
}

export type FabButtonProps = Appearance &
  (
    | Omit<ComponentPropsWithRef<'button'>, keyof Appearance | 'aria-pressed'>
    | (Omit<ComponentPropsWithRef<'a'>, keyof Appearance | 'href' | 'aria-pressed'> & { readonly href: string })
  );
