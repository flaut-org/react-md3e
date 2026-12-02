import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { themeScope } from './theme-provider.styles';
import type { ThemeProviderProps } from './theme-provider.types';

/** A CSS scope, not React context. Supports RSC, nested themes, and CSS-only system mode. */
export function ThemeProvider({ theme, colorScheme = 'system', slots, slotProps, children }: ThemeProviderProps) {
  const Root = slots?.root ?? 'div';
  const rootProps = mergeSlotProps<'div'>(
    { className: themeScope, ...(theme ? { style: theme.cssVariables } : {}) },
    slotProps?.root,
  );

  return (
    <Root {...rootProps} data-md3-theme="" data-color-scheme={colorScheme}>
      {children}
    </Root>
  );
}
