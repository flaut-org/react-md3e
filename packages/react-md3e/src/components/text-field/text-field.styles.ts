import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { motion, color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { textFieldClasses as classes } from './text-field.classes';
import { textFieldTokens as tokens } from './text-field.tokens';
import type { TextFieldTokenKey } from './text-field.tokens';

// These references are evaluated by Linaria; no token resolver enters the UI JavaScript.
const token = (name: TextFieldTokenKey, fallback: string) => `var(${tokens[name]}, ${fallback})`;
const stateToken = (name: TextFieldTokenKey, general: TextFieldTokenKey, fallback: string) =>
  token(name, token(general, fallback));
const restingType = typography('bodyLarge');
const floatingType = typography('bodySmall');
const labelTypography = {
  fontFamily: token('labelFontFamily', restingType.fontFamily),
  fontSize: token('labelFontSize', restingType.fontSize),
  lineHeight: token('labelLineHeight', restingType.lineHeight),
  fontWeight: token('labelFontWeight', restingType.fontWeight),
  letterSpacing: token('labelLetterSpacing', restingType.letterSpacing),
  textTransform: token('labelTextTransform', 'inherit'),
} satisfies StyleObject;
const floatingLabelTypography = {
  fontFamily: stateToken('floatingLabelFontFamily', 'labelFontFamily', floatingType.fontFamily),
  fontSize: stateToken('floatingLabelFontSize', 'labelFontSize', floatingType.fontSize),
  lineHeight: stateToken('floatingLabelLineHeight', 'labelLineHeight', floatingType.lineHeight),
  fontWeight: stateToken('floatingLabelFontWeight', 'labelFontWeight', floatingType.fontWeight),
  letterSpacing: stateToken('floatingLabelLetterSpacing', 'labelLetterSpacing', floatingType.letterSpacing),
  textTransform: stateToken('floatingLabelTextTransform', 'labelTextTransform', 'inherit'),
} satisfies StyleObject;
// The native input identity adds no state weight: later error colors must beat ordinary focus.
const inputFocus = `:has(:where(.${classes.htmlInput}):focus)` as const;
const floating =
  `&:not(.${classes.notShrink}):is(${inputFocus}, :has(.${classes.htmlInput}:not(:placeholder-shown)), :has(.${classes.htmlInput}:autofill), .${classes.shrink})` as const;
const fieldGap = token('gap', '12px');
const withPrefix = 'fit-content(50%) minmax(min(3ch, 25%), 1fr)';
const disabledForeground = `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`;
const rootStyles = {
  ...nativeHidden,
  '--_field-outline': token('outlineColor', color('outline')),
  '--_field-label': token('labelColor', color('onSurfaceVariant')),
  '--_field-text': token('inputColor', color('onSurface')),
  '--_field-support': token('helperTextColor', color('onSurfaceVariant')),
  '--_field-caret': token('caretColor', color('primary')),
  '--_field-width': token('outlineWidth', '1px'),
  '--_field-placeholder-opacity': '0',
  '--_field-placeholder-color': token('placeholderColor', color('onSurfaceVariant')),
  '--_field-column': '1',
  '--_field-label-rest': '50%',
  '--_field-label-float': '0px',
  'display': 'inline-flex',
  'flexDirection': 'column',
  'verticalAlign': 'top',
  'inlineSize': token('width', '280px'),
  'maxInlineSize': '100%',
  'minInlineSize': 0,
  [`&.${classes.fullWidth}` as const]: { inlineSize: '100%' },
  [`&${inputFocus}` as const]: {
    '--_field-outline': stateToken('focusedOutlineColor', 'outlineColor', color('primary')),
    '--_field-label': stateToken('focusedLabelColor', 'labelColor', color('primary')),
    '--_field-width': stateToken('focusedOutlineWidth', 'outlineWidth', '2px'),
  },
  [`&.${classes.error}` as const]: {
    '--_field-outline': stateToken('errorOutlineColor', 'outlineColor', color('error')),
    '--_field-label': stateToken('errorLabelColor', 'labelColor', color('error')),
    '--_field-support': stateToken('errorHelperTextColor', 'helperTextColor', color('error')),
    '--_field-caret': stateToken('errorCaretColor', 'caretColor', color('error')),
  },
  [`& .${classes.inputLabel}` as const]: { color: 'var(--_field-label)' },
  [floating]: {
    '--_field-placeholder-opacity': '1',
    [`& .${classes.inputLabel}` as const]: {
      '--md3e-text-field-float': '1',
      ...floatingLabelTypography,
    },
    [`& .${classes.notch}` as const]: { maxInlineSize: '100%', paddingInline: 4 },
  },
  [`&.${classes.hasStartAdornment}` as const]: {
    '--_field-column': '2',
    [`& .${classes.input}` as const]: { gridTemplateColumns: withPrefix },
    [`&.${classes.outlined} .${classes.inputLabel}` as const]: {
      '@supports (inset-inline-start: anchor-size(inline))': {
        '--_field-prefix': `calc(anchor-size(--md3e-field-prefix inline, 0px) + ${fieldGap})`,
        '--_field-shift': 'calc(var(--_field-prefix) * pow(clamp(0, var(--md3e-text-field-float), 1), 3))',
        'insetInlineStart': 'calc(-1 * var(--_field-shift))',
        'maxInlineSize': 'calc(100% + var(--_field-shift))',
      },
    },
    [`${floating}.${classes.outlined} .${classes.inputLabel}` as const]: {
      '@supports not (inset-inline-start: anchor-size(inline))': { gridColumn: '1 / span 2' },
    },
  },
  [`&.${classes.hasEndAdornment} .${classes.input}` as const]: { gridTemplateColumns: 'minmax(0, 1fr) auto' },
  [`&.${classes.hasStartAdornment}.${classes.hasEndAdornment} .${classes.input}` as const]: {
    gridTemplateColumns: `${withPrefix} auto`,
  },
  [`&.${classes.filled}` as const]: {
    '--_field-label-float': '8px',
    '--_field-outline': token('outlineColor', color('onSurfaceVariant')),
    [`& .${classes.input}` as const]: {
      backgroundColor: token('containerColor', color('surfaceContainerHighest')),
      borderEndStartRadius: 0,
      borderEndEndRadius: 0,
    },
    [`& .${classes.input}::after` as const]: {
      content: "''",
      position: 'absolute',
      insetInline: 0,
      insetBlockEnd: 0,
      borderBlockEnd: 'var(--_field-width) solid var(--_field-outline)',
      pointerEvents: 'none',
    },
    [`&.${classes.hasLabel} .${classes.htmlInput}` as const]: { paddingBlock: '24px 8px' },
    [floating]: {
      [`& .${classes.inputLabel}` as const]: {
        transform: 'none',
      },
    },
    [`&${inputFocus}` as const]: {
      '--_field-outline': stateToken('focusedOutlineColor', 'outlineColor', color('primary')),
    },
    [`&.${classes.error}` as const]: {
      '--_field-outline': stateToken('errorOutlineColor', 'outlineColor', color('error')),
    },
  },
  [`&:not(.${classes.hasLabel}) .${classes.notchedOutline}` as const]: { insetBlockStart: 0 },
  [`&:not(.${classes.hasLabel}) .${classes.notch}` as const]: { display: 'none' },
  [`&:not(.${classes.hasLabel})` as const]: { '--_field-placeholder-opacity': '1' },
  [`&.${classes.multiline} .${classes.input}` as const]: { alignItems: 'flex-start' },
  [`&.${classes.multiline}` as const]: { '--_field-label-rest': '28px' },
  '@media (hover: hover)': {
    [`&:hover:not(.${classes.disabled}):not(${inputFocus})` as const]: {
      '--_field-outline': stateToken('hoveredOutlineColor', 'outlineColor', color('onSurface')),
    },
    [`&.${classes.error}:hover:not(.${classes.disabled}):not(${inputFocus})` as const]: {
      '--_field-outline': token(
        'hoveredErrorOutlineColor',
        stateToken('errorOutlineColor', 'outlineColor', color('onErrorContainer')),
      ),
      '--_field-label': stateToken('errorLabelColor', 'labelColor', color('onErrorContainer')),
    },
  },
  [`&.${classes.disabled}` as const]: {
    '--_field-outline': stateToken(
      'disabledOutlineColor',
      'outlineColor',
      `color-mix(in srgb, ${color('onSurface')} 12%, transparent)`,
    ),
    '--_field-label': stateToken('disabledLabelColor', 'labelColor', disabledForeground),
    '--_field-text': stateToken('disabledInputColor', 'inputColor', disabledForeground),
    '--_field-placeholder-color': stateToken('disabledPlaceholderColor', 'placeholderColor', disabledForeground),
    '--_field-support': stateToken('disabledHelperTextColor', 'helperTextColor', disabledForeground),
    '--_field-width': token('outlineWidth', '1px'),
    [`& .${classes.input}` as const]: { cursor: 'default' },
    [`& .${classes.startAdornment}, & .${classes.endAdornment}` as const]: { color: 'var(--_field-text)' },
  },
  [`&.${classes.disabled}.${classes.filled}` as const]: {
    '--_field-outline': stateToken('disabledOutlineColor', 'outlineColor', disabledForeground),
    [`& .${classes.input}` as const]: {
      backgroundColor: stateToken(
        'disabledContainerColor',
        'containerColor',
        `color-mix(in srgb, ${color('onSurface')} 4%, transparent)`,
      ),
    },
  },
  '@media (prefers-reduced-motion: reduce)': { [`& .${classes.inputLabel}` as const]: { transition: 'none' } },
  '@media (forced-colors: active)': {
    '--_field-outline': 'CanvasText',
    '--_field-label': 'CanvasText',
    '--_field-text': 'CanvasText',
    '--_field-support': 'CanvasText',
    '--_field-caret': 'CanvasText',
    '--_field-placeholder-color': 'CanvasText',
    [`&${inputFocus}` as const]: { '--_field-outline': 'Highlight', '--_field-label': 'Highlight' },
    [`&.${classes.error}` as const]: {
      '--_field-outline': 'CanvasText',
      '--_field-label': 'CanvasText',
      '--_field-support': 'CanvasText',
    },
    [`&.${classes.disabled}` as const]: {
      '--_field-outline': 'GrayText',
      '--_field-label': 'GrayText',
      '--_field-text': 'GrayText',
      '--_field-placeholder-color': 'GrayText',
      '--_field-support': 'GrayText',
    },
    [`& .${classes.input}` as const]: { backgroundColor: 'Canvas' },
  },
} satisfies StyleObject;

export const textFieldRoot = css`
  ${rootStyles}
`;

const containerStyles = {
  ...nativeHidden,
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  alignItems: 'center',
  gap: fieldGap,
  anchorScope: '--md3e-field-prefix',
  minBlockSize: token('minHeight', '56px'),
  boxSizing: 'border-box',
  paddingInline: token('paddingInline', '16px'),
  borderRadius: token('borderRadius', 'var(--md-sys-shape-corner-extra-small, 4px)'),
  color: 'var(--_field-text)',
  cursor: 'text',
  minInlineSize: 0,
} satisfies StyleObject;

export const textFieldContainer = css`
  ${containerStyles}
`;

const inputStyles = {
  ...nativeHidden,
  ...typography('bodyLarge'),
  'display': 'block',
  'gridColumn': 'var(--_field-column)',
  'gridRow': 1,
  'flex': '1 1 0%',
  'inlineSize': '100%',
  'minInlineSize': 0,
  'boxSizing': 'border-box',
  'padding': '16px 0',
  'margin': 0,
  'border': 0,
  'outline': 'none',
  'borderRadius': 0,
  'color': 'var(--_field-text)',
  'WebkitTextFillColor': 'var(--_field-text)',
  'caretColor': 'var(--_field-caret)',
  'backgroundColor': 'transparent',
  'resize': 'vertical',
  '&::placeholder': {
    color: 'var(--_field-placeholder-color)',
    WebkitTextFillColor: 'var(--_field-placeholder-color)',
    opacity: 'var(--_field-placeholder-opacity)',
  },
  '&:disabled': { cursor: 'default' },
} satisfies StyleObject;

export const textFieldInput = css`
  ${inputStyles}
`;

const labelSpatialMotion = 'var(--_field-label-spatial-motion)';
const labelMotionStyles = { '--_field-label-spatial-motion': motion('spatial') } satisfies StyleObject;
const labelStyles = {
  '@property --md3e-text-field-float': { syntax: '"<number>"', inherits: 'false', initialValue: 0 },
  ...labelTypography,
  ...labelMotionStyles,
  'position': 'absolute',
  'gridColumn': 'var(--_field-column) / span 1',
  'gridRow': 1,
  'insetInlineStart': 0,
  'insetBlockStart': `calc(var(--_field-label-rest) * (1 - var(--md3e-text-field-float)) + ${token('floatingLabelInsetBlockStart', 'var(--_field-label-float)')} * var(--md3e-text-field-float))`,
  'transform': 'translateY(-50%)',
  'maxInlineSize': '100%',
  'overflow': 'hidden',
  'whiteSpace': 'nowrap',
  'textOverflow': 'ellipsis',
  'pointerEvents': 'none',
  'transition': `--md3e-text-field-float ${labelSpatialMotion}, transform ${labelSpatialMotion}, font-size ${labelSpatialMotion}, line-height ${labelSpatialMotion}, letter-spacing ${labelSpatialMotion}, color ${motion('effects')}`,
} satisfies StyleObject;

export const textFieldLabel = css`
  ${labelStyles}
`;

const outlineStyles = {
  position: 'absolute',
  inset: 0,
  insetBlockStart: `calc(${token('floatingLabelInsetBlockStart', '0px')} - ${floatingLabelTypography.lineHeight} / 2)`,
  margin: 0,
  padding: '0 12px',
  border: 'var(--_field-width) solid var(--_field-outline)',
  borderRadius: 'inherit',
  pointerEvents: 'none',
  minInlineSize: 0,
  [`& .${classes.notch}` as const]: {
    ...floatingLabelTypography,
    height: floatingLabelTypography.lineHeight,
    maxInlineSize: 0,
    padding: 0,
    visibility: 'hidden',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  [`& .${classes.notchText}` as const]: { padding: 0 },
} satisfies StyleObject;

export const textFieldOutline = css`
  ${outlineStyles}
`;

const adornmentStyles = {
  ...typography('bodyLarge'),
  'display': 'inline-flex',
  'alignItems': 'center',
  'gap': 4,
  'flexShrink': 0,
  'gridRow': 1,
  [`&.${classes.startAdornment}` as const]: {
    gridColumn: 1,
    anchorName: '--md3e-field-prefix',
    minInlineSize: 0,
    overflowWrap: 'anywhere',
    marginBlock: 16,
  },
  [`&.${classes.endAdornment}` as const]: { gridColumn: '-2 / -1' },
  'color': color('onSurfaceVariant'),
  '& > svg': { inlineSize: 24, blockSize: 24, fill: 'currentColor' },
} satisfies StyleObject;

export const textFieldAdornment = css`
  ${adornmentStyles}
`;

const helperStyles = {
  ...typography('bodySmall'),
  color: 'var(--_field-support)',
  margin: '4px 16px 0',
  overflowWrap: 'anywhere',
} satisfies StyleObject;

export const textFieldHelper = css`
  ${helperStyles}
`;
