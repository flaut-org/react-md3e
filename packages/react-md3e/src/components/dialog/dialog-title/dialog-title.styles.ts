import { css } from '@linaria/core';
import { color, typography } from '../../../styles/theme-tokens';
import { componentValue } from '../../../styles/component-value';
import type { StyleObject } from '../../../styles/style-object.types';
import { dialogActionsClasses } from '../dialog-actions/dialog-actions.classes';
import { dialogTitleClasses } from './dialog-title.classes';
import { dialogTitleTokens } from './dialog-title.tokens';

const titleTypography = typography('headlineSmall');
const titleStyles = {
  '--_dialog-title-effective-font-family': componentValue([dialogTitleTokens.fontFamily], titleTypography.fontFamily),
  '--_dialog-title-effective-font-size': componentValue([dialogTitleTokens.fontSize], titleTypography.fontSize),
  '--_dialog-title-effective-line-height': componentValue([dialogTitleTokens.lineHeight], titleTypography.lineHeight),
  '--_dialog-title-effective-font-weight': componentValue([dialogTitleTokens.fontWeight], titleTypography.fontWeight),
  '--_dialog-title-effective-letter-spacing': componentValue(
    [dialogTitleTokens.letterSpacing],
    titleTypography.letterSpacing,
  ),
  '--_dialog-title-effective-min-height': componentValue([dialogTitleTokens.minHeight], 'auto'),
  '--_dialog-title-effective-gap': componentValue([dialogTitleTokens.gap], 'normal'),
  '--_dialog-title-effective-padding-block': componentValue([dialogTitleTokens.paddingBlock], '24px 16px'),
  'fontFamily': 'var(--_dialog-title-effective-font-family)',
  'fontSize': 'var(--_dialog-title-effective-font-size)',
  'lineHeight': 'var(--_dialog-title-effective-line-height)',
  'fontWeight': 'var(--_dialog-title-effective-font-weight)',
  'letterSpacing': 'var(--_dialog-title-effective-letter-spacing)',
  'flexShrink': 0,
  'boxSizing': 'border-box',
  'margin': 0,
  'minBlockSize': 'var(--_dialog-title-effective-min-height)',
  'gap': 'var(--_dialog-title-effective-gap)',
  'paddingBlock': 'var(--_dialog-title-effective-padding-block)',
  'paddingInline': `var(${dialogTitleTokens.paddingInline}, 24px)`,
  'color': `var(${dialogTitleTokens.color}, ${color('onSurface')})`,
  [`&.${dialogTitleClasses.hasIcon}` as const]: { textAlign: 'center' },
  '&:last-child': {
    '--_dialog-title-effective-padding-block': componentValue([dialogTitleTokens.paddingBlock], '24px'),
  },
  [`& + .${dialogActionsClasses.root}` as const]: {
    '--_md3e-context-dialog-actions-padding-block-start': '8px',
    'paddingBlockStart': 'var(--_dialog-actions-effective-padding-block-start, 8px)',
  },
} satisfies StyleObject;

export const dialogTitle = css`
  ${titleStyles}
`;

const iconStyles = {
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': `var(${dialogTitleTokens.iconSize}, 24px)`,
  'blockSize': `var(${dialogTitleTokens.iconSize}, 24px)`,
  'marginInline': 'auto',
  'marginBlockEnd': `var(${dialogTitleTokens.iconGap}, 16px)`,
  'color': `var(${dialogTitleTokens.iconColor}, ${color('secondary')})`,
  'fill': 'currentColor',
  '& > svg': { inlineSize: '100%', blockSize: '100%' },
} satisfies StyleObject;

export const dialogIcon = css`
  ${iconStyles}
`;
