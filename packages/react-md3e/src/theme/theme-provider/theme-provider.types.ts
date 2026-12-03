import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { ColorSchemePreference, Theme } from '../theme.types';

interface ThemeProviderElements {
  readonly root: 'div';
}

export interface ThemeProviderOwnerState {
  readonly theme: Theme | undefined;
  readonly colorScheme: ColorSchemePreference;
}

export type ThemeProviderSlots = Slots<ThemeProviderElements>;
export type ThemeProviderSlotProps = SlotPropsMap<ThemeProviderElements, ThemeProviderOwnerState>;

export interface ThemeProviderProps {
  readonly children?: ReactNode;
  readonly theme?: Theme;
  readonly colorScheme?: ColorSchemePreference;
  /** Replacement root forwarding div-compatible props, children and ref. Defaults to div. */
  readonly slots?: ThemeProviderSlots;
  /** Native scope props, or a callback receiving the theme and normalized color scheme. */
  readonly slotProps?: ThemeProviderSlotProps;
}
