import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motion, typography } from '../../styles/theme-tokens';
import { elevationShadow } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { textFieldClasses } from '../text-field/text-field.classes';
import { buttonClasses } from '../button/button.classes';
import { iconButtonClasses } from '../icon-button/icon-button.classes';
import { autocompleteClasses as classes } from './autocomplete.classes';
import { autocompleteTokens as tokens } from './autocomplete.tokens';

const rootStyles = {
  ...nativeHidden,
  display: 'inline-flex',
  flexDirection: 'column',
  inlineSize: `var(${tokens.width}, 280px)`,
  maxInlineSize: '100%',
  minInlineSize: 0,
  [`&.${classes.fullWidth}` as const]: { inlineSize: `var(${tokens.width}, 100%)` },
  [`& .${textFieldClasses.root}` as const]: { inlineSize: '100%' },
  [`&.${classes.multiple} .${textFieldClasses.input}` as const]: {
    display: 'flex',
    flexWrap: 'wrap',
    paddingBlock: `var(${tokens.multiplePaddingBlock}, 8px)`,
    gap: `var(${tokens.multipleGap}, 8px)`,
  },
  // Preserve the existing internal priority over TextField's single-row floating geometry.
  [`&&&.${classes.multiple} .${textFieldClasses.inputLabel}` as const]: {
    insetInlineStart: `var(${tokens.multipleLabelInsetInlineStart}, 16px)`,
    maxInlineSize: 'calc(100% - 32px)',
  },
  [`&&&.${classes.multiple} .${textFieldClasses.filled} .${textFieldClasses.inputLabel}` as const]: {
    insetInlineStart: `var(${tokens.multipleFilledLabelInsetInlineStart}, 52px)`,
  },
  [`&.${classes.multiple} .${textFieldClasses.startAdornment}` as const]: { display: 'contents' },
  [`&.${classes.multiple} .${textFieldClasses.htmlInput}` as const]: {
    flexBasis: `var(${tokens.multipleInputMinWidth}, 64px)`,
    inlineSize: `var(${tokens.multipleInputMinWidth}, 64px)`,
    paddingBlock: `var(${tokens.multipleInputPaddingBlock}, 8px)`,
  },
  [`&.${classes.multiple} .${textFieldClasses.endAdornment}` as const]: { marginInlineStart: 'auto' },
} satisfies StyleObject;

export const autocompleteRoot = css`
  ${rootStyles}
`;

const positionerStyles = {
  zIndex: `var(${tokens.popupZIndex}, 1400)`,
  outline: 'none',
  inlineSize: `var(${tokens.popupWidth}, var(--anchor-width))`,
  maxInlineSize: `var(${tokens.popupMaxWidth}, var(--available-width))`,
} satisfies StyleObject;

export const autocompletePositioner = css`
  ${positionerStyles}
`;

const popupStyles = {
  [`&.${classes.paper}` as const]: {
    '--_menu-radius': `var(${tokens.popupBorderRadius}, var(--md-sys-shape-corner-large, 16px))`,
    '--_menu-container': `var(${tokens.popupContainerColor}, ${color('surfaceContainerLow')})`,
    '--_menu-label': `var(${tokens.popupLabelColor}, ${color('onSurface')})`,
    '--_menu-icon': `var(${tokens.popupIconColor}, ${color('onSurfaceVariant')})`,
    '--_menu-supporting': `var(${tokens.popupSupportingTextColor}, ${color('onSurfaceVariant')})`,
    '--_menu-selected': `var(${tokens.popupSelectedContainerColor}, ${color('tertiaryContainer')})`,
    '--_menu-on-selected': `var(${tokens.popupSelectedLabelColor}, ${color('onTertiaryContainer')})`,
    '--_menu-disabled': `var(${tokens.popupDisabledColor}, ${color('onSurface')})`,
    '--_menu-height': `var(${tokens.optionMinHeight}, 48px)`,
    'inlineSize': '100%',
    'minInlineSize': 0,
    'maxInlineSize': '100%',
    'gap': 0,
    'maxBlockSize': `var(${tokens.popupMaxHeight}, min(480px, var(--available-height)))`,
    'padding': `var(${tokens.popupPadding}, 4px)`,
    'boxShadow': `var(${tokens.popupBoxShadow}, ${elevationShadow(3)})`,
  },
  '@media (forced-colors: active)': {
    [`&.${classes.paper}` as const]: {
      '--_menu-label': 'CanvasText',
      '--_menu-icon': 'CanvasText',
      '--_menu-supporting': 'CanvasText',
      '--_menu-selected': 'Highlight',
      '--_menu-on-selected': 'HighlightText',
      '--_menu-disabled': 'GrayText',
      '--_menu-container': 'Canvas',
      'backgroundColor': 'Canvas',
      'boxShadow': 'none',
    },
  },
} satisfies StyleObject;

export const autocompletePopup = css`
  ${popupStyles}
`;

const listStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: `var(${tokens.listboxGap}, 2px)`,
  outline: 'none',
} satisfies StyleObject;

export const autocompleteList = css`
  ${listStyles}
`;

const optionStyles = {
  'gap': `var(${tokens.optionGap}, 12px)`,
  'minBlockSize': `var(${tokens.optionMinHeight}, var(--_menu-height))`,
  'paddingBlock': `var(${tokens.optionPaddingBlock}, 8px)`,
  'paddingInline': `var(${tokens.optionPaddingInline}, 16px)`,
  'borderRadius': `var(${tokens.optionBorderRadius}, var(--md-sys-shape-corner-extra-small, 4px))`,
  '&:first-child': {
    borderStartStartRadius: `var(${tokens.optionBorderRadius}, var(--_menu-item-start-radius))`,
    borderStartEndRadius: `var(${tokens.optionBorderRadius}, var(--_menu-item-start-radius))`,
  },
  [`&:nth-last-child(1 of :where(.${classes.option}:not([hidden])))` as const]: {
    borderEndStartRadius: `var(${tokens.optionBorderRadius}, var(--_menu-item-end-radius))`,
    borderEndEndRadius: `var(${tokens.optionBorderRadius}, var(--_menu-item-end-radius))`,
  },
  [`&.${classes.option}.${classes.optionSelected}` as const]: {
    borderRadius: `var(${tokens.optionSelectedBorderRadius}, var(${tokens.optionBorderRadius}, var(--md-sys-shape-corner-medium, 12px)))`,
  },
} satisfies StyleObject;

export const autocompleteOption = css`
  ${optionStyles}
`;

const optionBodyStyles = { gap: `var(${tokens.optionGap}, 12px)` } satisfies StyleObject;

export const autocompleteOptionBody = css`
  ${optionBodyStyles}
`;

const statusDefaults = typography('bodyMedium');
const statusStyles = {
  ...statusDefaults,
  'fontFamily': `var(${tokens.statusFontFamily}, ${statusDefaults.fontFamily})`,
  'fontSize': `var(${tokens.statusFontSize}, ${statusDefaults.fontSize})`,
  'lineHeight': `var(${tokens.statusLineHeight}, ${statusDefaults.lineHeight})`,
  'fontWeight': `var(${tokens.statusFontWeight}, ${statusDefaults.fontWeight})`,
  'letterSpacing': `var(${tokens.statusLetterSpacing}, ${statusDefaults.letterSpacing})`,
  'padding': `var(${tokens.statusPadding}, 16px)`,
  'color': `var(${tokens.statusColor}, var(--_menu-supporting))`,
  '@media (forced-colors: active)': { color: 'CanvasText' },
} satisfies StyleObject;

export const autocompleteStatus = css`
  ${statusStyles}
`;

const actionStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'flexShrink': 0,
  'inlineSize': `var(${tokens.indicatorSize}, 48px)`,
  'blockSize': `var(${tokens.indicatorSize}, 48px)`,
  'margin': 0,
  'border': 0,
  'borderRadius': `var(${tokens.indicatorBorderRadius}, 50%)`,
  'padding': 0,
  'background': 'transparent',
  'color': `var(${tokens.indicatorColor}, ${color('onSurfaceVariant')})`,
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  // The old trailing target paint inset stays unchanged; custom size is an intentional consumer layout choice.
  '&:last-child': { marginInlineEnd: -12 },
  [`& .${classes.actionIcon}` as const]: {
    position: 'relative',
    inlineSize: `var(${tokens.indicatorIconSize}, 24px)`,
    blockSize: `var(${tokens.indicatorIconSize}, 24px)`,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
  },
  // Registered library replacements keep their own state layer; native wrappers use this one.
  [`&:not(.${buttonClasses.root}, .${iconButtonClasses.root})::before` as const]: {
    content: "''",
    position: 'absolute',
    inset: `var(${tokens.indicatorStateInset}, 4px)`,
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  '&:focus-visible': {
    outline: `3px solid var(${tokens.indicatorFocusRingColor}, ${color('secondary')})`,
    outlineOffset: -3,
  },
  '&:focus-visible::before': { opacity: `var(${tokens.indicatorFocusOpacity}, 0.1)` },
  '&:active:not(:disabled)::before': { opacity: `var(${tokens.indicatorPressedOpacity}, 0.1)` },
  '&:disabled': { cursor: 'default', opacity: `var(${tokens.indicatorDisabledOpacity}, 0.38)` },
  '@media (hover: hover)': {
    '&:hover:not(:disabled):not(:focus-visible)::before': { opacity: `var(${tokens.indicatorHoverOpacity}, 0.08)` },
    '&:hover:active:not(:disabled)::before': { opacity: `var(${tokens.indicatorPressedOpacity}, 0.1)` },
  },
  '@media (prefers-reduced-motion: reduce)': {
    [`&:not(.${buttonClasses.root}, .${iconButtonClasses.root})::before` as const]: { transition: 'none' },
  },
  '@media (forced-colors: active)': {
    'color': 'ButtonText',
    '&:disabled': { color: 'GrayText', opacity: 1 },
    '&:focus-visible': { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;

export const autocompleteAction = css`
  ${actionStyles}
`;
