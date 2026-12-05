import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { ColorSchemeScope, Theme } from '../theme.types';

interface ThemeProviderElements {
  readonly root: 'div';
}

export interface ThemeProviderOwnerState {
  readonly theme: Theme | undefined;
  /** Scope state includes inherit; narrow before using it as a stored ColorSchemePreference. */
  readonly colorScheme: ColorSchemeScope;
}

export type ThemeProviderSlots = Slots<ThemeProviderElements>;
export type ThemeProviderSlotProps = SlotPropsMap<ThemeProviderElements, ThemeProviderOwnerState>;

export interface ThemeProviderProps {
  readonly children?: ReactNode;
  readonly theme?: Theme;
  /** Defaults to system; inherit follows the nearest ancestor instead of resetting to OS mode. */
  readonly colorScheme?: ColorSchemeScope;
  /** Replacement root forwarding div-compatible props, children and ref. Defaults to div. */
  readonly slots?: ThemeProviderSlots;
  /** Native scope props, or a callback receiving the theme and normalized color scheme. */
  readonly slotProps?: ThemeProviderSlotProps;
}
