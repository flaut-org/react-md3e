import { css } from '@linaria/core';
import type { StyleObject } from '../../styles/style-object.types';
import type { ColorSchemePreference } from '../theme.types';

const documentRoot = ':root:has(script[data-md3-color-scheme-init])';

type DocumentSelector = typeof documentRoot | `${typeof documentRoot}[data-color-scheme="${ColorSchemePreference}"]`;

// Declarative selectors also let consumer compilers lower light-dark() consistently. Do not
// depend on their private compatibility variables or duplicate this document policy in app resets.
const documentSchemeStyles = {
  ':global()': {
    [documentRoot]: { colorScheme: 'light dark' },
    [`${documentRoot}[data-color-scheme="light"]`]: { colorScheme: 'light' },
    [`${documentRoot}[data-color-scheme="dark"]`]: { colorScheme: 'dark' },
    [`${documentRoot}[data-color-scheme="system"]`]: { colorScheme: 'light dark' },
  },
} satisfies { readonly ':global()': Readonly<Record<DocumentSelector, StyleObject>> };

export const documentScheme = css`
  ${documentSchemeStyles}
`;
