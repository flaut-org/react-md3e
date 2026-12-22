import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import { color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { listItemClasses } from './list-item/list-item.classes';
import { listItemTokens } from './list-item/list-item.tokens';
import { listClasses } from './list.classes';
import { listTokens } from './list.tokens';

const rootStyles = {
  ...nativeHidden,
  '--_list-inner': `var(${listTokens.innerCornerRadius}, var(--md-sys-shape-corner-extra-small, 4px))`,
  '--_list-outer': `var(${listTokens.outerCornerRadius}, var(--md-sys-shape-corner-large, 16px))`,
  '--_list-top': 'var(--_list-inner)',
  '--_list-bottom': 'var(--_list-inner)',
  'display': 'flex',
  'flexDirection': 'column',
  'gap': `var(${listTokens.gap}, 2px)`,
  'paddingBlock': `var(${listTokens.paddingBlock}, 8px)`,
  'paddingInline': `var(${listTokens.paddingInline}, 0px)`,
  'margin': 0,
  'listStyle': 'none',
  'minInlineSize': 0,
  'boxSizing': 'border-box',
  [`&.${listClasses.standard}` as const]: {
    '--_list-inner': `var(${listTokens.innerCornerRadius}, 0px)`,
    '--_list-outer': `var(${listTokens.outerCornerRadius}, 0px)`,
    'gap': `var(${listTokens.gap}, 0px)`,
  },
  [`&.${listClasses.disablePadding}` as const]: { paddingBlock: `var(${listTokens.paddingBlock}, 0px)` },
  [`&.${listClasses.segmented} > .${listItemClasses.root}[data-open]` as const]: {
    backgroundColor: componentValue(
      [
        listItemTokens.expandedContainerColor,
        listItemTokens.containerColor,
        listTokens.expandedSegmentedItemContainerColor,
      ],
      color('surface'),
      [],
    ),
  },
  [`& > .${listItemClasses.root}:first-child` as const]: { '--_list-top': 'var(--_list-outer)' },
  [`& > .${listItemClasses.root}:last-child` as const]: { '--_list-bottom': 'var(--_list-outer)' },
} satisfies StyleObject;

export const listRoot = css`
  ${rootStyles}
`;
