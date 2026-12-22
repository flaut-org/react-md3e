import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import { color, motion } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { componentValue } from '../../../styles/component-value';
import { listItemClasses } from './list-item.classes';
import { listItemTokens } from './list-item.tokens';

const itemStyles = {
  ...nativeHidden,
  '--_outline-width': '0px',
  '--_list-label': `var(${listItemTokens.labelColor}, ${color('onSurface')})`,
  '--_list-supporting': `var(${listItemTokens.supportingColor}, ${color('onSurfaceVariant')})`,
  '--_list-icon': `var(${listItemTokens.iconColor}, ${color('onSurfaceVariant')})`,
  'position': 'relative',
  'display': 'flex',
  'alignItems': 'center',
  'gap': `var(${listItemTokens.gap}, 12px)`,
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'minBlockSize': `var(${listItemTokens.minHeight}, 56px)`,
  'paddingBlock': `var(${listItemTokens.paddingBlock}, 10px)`,
  'paddingInline': `var(${listItemTokens.paddingInline}, 16px)`,
  'borderStartStartRadius': `var(${listItemTokens.containerShape}, var(--_list-top, 4px))`,
  'borderStartEndRadius': `var(${listItemTokens.containerShape}, var(--_list-top, 4px))`,
  'borderEndStartRadius': `var(${listItemTokens.containerShape}, var(--_list-bottom, 4px))`,
  'borderEndEndRadius': `var(${listItemTokens.containerShape}, var(--_list-bottom, 4px))`,
  'color': 'var(--_list-label)',
  'backgroundColor': `var(${listItemTokens.containerColor}, ${color('surface')})`,
  'transition': `border-radius ${motion('spatial')}, background-color ${motion('effects')}`,
  'overflowWrap': 'anywhere',
  [`&.${listItemClasses.divider}::after` as const]: {
    content: "''",
    position: 'absolute',
    insetInline: `var(${listItemTokens.dividerInset}, 16px)`,
    insetBlockEnd: 0,
    borderBlockEnd: `var(${listItemTokens.dividerWidth}, 1px) solid var(${listItemTokens.dividerColor}, ${color('outlineVariant')})`,
    pointerEvents: 'none',
  },
  [`&.${listItemClasses.lines2}` as const]: {
    minBlockSize: componentValue([listItemTokens.twoLineMinHeight, listItemTokens.minHeight], '72px', []),
  },
  [`&.${listItemClasses.lines3}` as const]: {
    minBlockSize: componentValue([listItemTokens.threeLineMinHeight, listItemTokens.minHeight], '88px', []),
    alignItems: 'flex-start',
  },
  [`&.${listItemClasses.selectable}, &.${listItemClasses.actionable}` as const]: { display: 'block', padding: 0 },
  [`&.${listItemClasses.expandable}[data-open]` as const]: {
    borderRadius: componentValue(
      [listItemTokens.expandedContainerShape, listItemTokens.containerShape],
      'var(--md-sys-shape-corner-large, 16px)',
      [],
    ),
    backgroundColor: componentValue(
      [listItemTokens.expandedContainerColor, listItemTokens.containerColor],
      color('surface'),
      [],
    ),
  },
  [`&:has(> :where(.${listItemClasses.action})[aria-selected='true'])` as const]: {
    '--_list-label': componentValue(
      [listItemTokens.selectedLabelColor, listItemTokens.labelColor],
      color('onSecondaryContainer'),
      [],
    ),
    '--_list-supporting': componentValue(
      [listItemTokens.selectedSupportingColor, listItemTokens.supportingColor],
      color('onSecondaryContainer'),
      [],
    ),
    '--_list-icon': componentValue(
      [listItemTokens.selectedIconColor, listItemTokens.iconColor],
      color('onSecondaryContainer'),
      [],
    ),
    'backgroundColor': componentValue(
      [listItemTokens.selectedContainerColor, listItemTokens.containerColor],
      color('secondaryContainer'),
      [],
    ),
    'borderRadius': componentValue(
      [listItemTokens.selectedContainerShape, listItemTokens.containerShape],
      'var(--md-sys-shape-corner-large, 16px)',
      [],
    ),
  },
  [`&:has(> :where(.${listItemClasses.action}):focus-visible)` as const]: {
    outline: `var(${listItemTokens.focusIndicatorWidth}, 3px) solid var(${listItemTokens.focusIndicatorColor}, ${color('secondary')})`,
    outlineOffset: `calc(-1 * var(${listItemTokens.focusIndicatorWidth}, 3px))`,
  },
  [`&.${listItemClasses.disabled}` as const]: {
    '--_list-label': componentValue(
      [listItemTokens.disabledColor, listItemTokens.labelColor],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
    '--_list-supporting': componentValue(
      [listItemTokens.disabledColor, listItemTokens.supportingColor],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
    '--_list-icon': componentValue(
      [listItemTokens.disabledColor, listItemTokens.iconColor],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
    'backgroundColor': componentValue(
      [listItemTokens.disabledContainerColor, listItemTokens.containerColor],
      `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
      [],
    ),
  },
  [`&.${listItemClasses.disabled}:has(> :where(.${listItemClasses.action})[aria-selected='true'])` as const]: {
    backgroundColor: componentValue(
      [
        listItemTokens.disabledSelectedContainerColor,
        listItemTokens.disabledContainerColor,
        listItemTokens.containerColor,
      ],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    [`&:has(> :where(.${listItemClasses.action})[aria-selected='true'])` as const]: {
      '--_list-label': 'HighlightText',
      '--_list-supporting': 'HighlightText',
      '--_list-icon': 'HighlightText',
      '--_selection-active': 'HighlightText',
      '--_selection-mark': 'Highlight',
      'backgroundColor': 'Highlight',
      'forcedColorAdjust': 'none',
    },
    [`&.${listItemClasses.disabled}` as const]: {
      '--_list-label': 'GrayText',
      '--_list-supporting': 'GrayText',
      '--_list-icon': 'GrayText',
    },
    [`&:has(> :where(.${listItemClasses.action}):focus-visible)` as const]: { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;

export const listItem = css`
  ${itemStyles}
`;
