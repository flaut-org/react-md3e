import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { themeProviderClasses } from './theme-provider.classes';
import { themeScope } from './theme-provider.styles';
import type { ThemeProviderOwnerState, ThemeProviderProps } from './theme-provider.types';

/** A CSS scope, not React context. Supports RSC, nested themes, and CSS-only system mode. */
export function ThemeProvider({ theme, colorScheme = 'system', slots, slotProps, children }: ThemeProviderProps) {
  const ownerState: ThemeProviderOwnerState = { theme, colorScheme };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        themeScope,
        themeProviderClasses.root,
        colorScheme === 'light' && themeProviderClasses.light,
        colorScheme === 'dark' && themeProviderClasses.dark,
        colorScheme === 'system' && themeProviderClasses.system,
        colorScheme === 'inherit' && themeProviderClasses.inherit,
      ]
        .filter(Boolean)
        .join(' '),
      ...(theme ? { style: theme.cssVariables } : {}),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(
    slots?.root ?? 'div',
    { ...rootProps, 'data-md3-theme': '', 'data-color-scheme': colorScheme },
    children,
  );
}

registerSlotComponent(ThemeProvider, 'root');
