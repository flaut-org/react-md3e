import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { ColorSchemePreference, Theme } from '../theme.types';

interface ThemeProviderElements {
  readonly root: 'div';
}

export type ThemeProviderSlots = Slots<ThemeProviderElements>;
export type ThemeProviderSlotProps = SlotPropsMap<ThemeProviderElements>;

export interface ThemeProviderProps {
  readonly children?: ReactNode;
  readonly theme?: Theme;
  readonly colorScheme?: ColorSchemePreference;
  /** Replacement root forwarding div-compatible props, children and ref. Defaults to div. */
  readonly slots?: ThemeProviderSlots;
  /** Native attributes, className, style, events and ref for the CSS scope. */
  readonly slotProps?: ThemeProviderSlotProps;
}
