import { css } from '@linaria/core';
import type { StyleObject } from '../../styles/style-object.types';
import { themeProviderClasses } from './theme-provider.classes';
import { themeProviderTokens } from './theme-provider.tokens';

import defaultTheme from '../default-theme.generated.json';

// Linaria evaluates this object at build time; only the class name remains in UI JS.
const themeScopeStyles = {
  ...defaultTheme.cssVariables,
  color: `var(${themeProviderTokens.color}, var(--md-sys-color-on-surface))`,
  backgroundColor: `var(${themeProviderTokens.backgroundColor}, var(--md-sys-color-surface))`,
  fontFamily: `var(${themeProviderTokens.fontFamily}, var(--md-sys-typescale-body-large-font))`,
  [`&.${themeProviderClasses.light}`]: { colorScheme: 'light' },
  [`&.${themeProviderClasses.dark}`]: { colorScheme: 'dark' },
  [`&.${themeProviderClasses.system}`]: { colorScheme: 'light dark' },
  [`&.${themeProviderClasses.inherit}`]: { colorScheme: 'inherit' },
} satisfies StyleObject;

export const themeScope = css`
  ${themeScopeStyles}
`;
