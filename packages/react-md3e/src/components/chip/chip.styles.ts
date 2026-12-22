import { css } from '@linaria/core';
import { rippleSurface } from '../../internal/ripple/ripple.styles';
import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import { shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { chipClasses } from './chip.classes';
import { chipTokens } from './chip.tokens';
import { chipSetClasses } from './chip-set/chip-set.classes';
import { chipSetTokens } from './chip-set/chip-set.tokens';

// Preserve Chip's exact web shadow geometry; share only the repeated system-color mixtures.
const elevation1 = '0 1px 2px var(--_shadow-key), 0 1px 3px var(--_shadow-ambient)';
const elevation2 = '0 1px 2px var(--_shadow-key), 0 2px 6px var(--_shadow-ambient)';
const elevation4 = '0 4px 4px var(--_shadow-key), 0 6px 10px 4px var(--_shadow-ambient)';
const labelTypography = typography('labelLarge');
const controls = `:where(.${chipClasses.action}:not(.${chipClasses.passive}), .${chipClasses.deleteButton})` as const;

/** Build-time private hashes need a selector-only key type; declarations remain fully checked. */
function privatePart<Rules extends StyleObject>(
  selector: `&${string}`,
  styles: Rules,
): Readonly<Record<`&${string}`, Rules>> {
  return { [selector]: styles };
}

const controlStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'blockSize': '100%',
  'paddingBlock': 0,
  'border': 0,
  'borderRadius': 'inherit',
  'background': 'transparent',
  'color': 'inherit',
  'font': 'inherit',
  'letterSpacing': 'inherit',
  'textDecoration': 'none',
  'appearance': 'none',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 'calc(-1 * var(--_outline-width))',
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity var(--_chip-effects-motion)`,
  },
  // Extend each independent control to the shared target without changing its painted surface.
  '&::after': {
    content: "''",
    position: 'absolute',
    insetInline: 0,
    insetBlock: 'calc(min(0px, var(--_chip-height) - var(--_chip-touch-target)) / 2 - var(--_outline-width))',
  },
  '&:first-child::after': { insetInlineStart: 'calc(-1 * var(--_outline-width))' },
  '&:last-child::after': { insetInlineEnd: 'calc(-1 * var(--_outline-width))' },
  '&:focus-visible': { outline: 'none' },
  "&:disabled, &[aria-disabled='true']": { cursor: 'default' },
  '@media (hover: hover)': {
    "&:hover:not(:disabled):not([aria-disabled='true']):not(:focus-visible)::before": { opacity: 0.08 },
  },
  // Equal-specificity pressed state follows hover, so one rule covers both pointer capabilities.
  "&:active:not(:disabled):not([aria-disabled='true']):not(:has([data-md3-ripple-ink]))::before": { opacity: 0.1 },
  '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
  '@media (forced-colors: active)': { '&:focus-visible': { outlineColor: 'Highlight' } },
} satisfies StyleObject;

export const chipControl = css`
  ${controlStyles}
`;

const actionStyles = {
  'flex': '1 1 auto',
  'gap': 'var(--_chip-gap)',
  'minInlineSize': 24,
  // The outline counts toward MD3's outer-edge content padding.
  'paddingInline':
    'calc(var(--_chip-padding-start) - var(--_outline-width)) calc(var(--_chip-padding-end) - var(--_outline-width))',
  '&:not(:last-child)': {
    paddingInlineEnd: 0,
  },
  // Primary actions highlight the entire chip, including its trailing icon. Keep the touch
  // target on the primary button so it cannot intercept the independent delete action.
  ...privatePart(`&:not(:last-child)::before, &:not(:last-child) > .${rippleSurface}`, {
    insetInlineEnd: 'calc(-1 * var(--_chip-delete-width) - var(--_outline-width))',
  }),
  [`&.${chipClasses.passive}` as const]: { cursor: 'default' },
  [`&.${chipClasses.passive}::before, &.${chipClasses.passive}::after` as const]: { display: 'none' },
} satisfies StyleObject;

export const chipAction = css`
  ${actionStyles}
`;

const deleteSurfaceStyles = {
  '--_outline-width': '0px',
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'flexShrink': 0,
  'inlineSize': `var(${chipTokens.deleteSurfaceSize}, 24px)`,
  'blockSize': `var(${chipTokens.deleteSurfaceSize}, 24px)`,
  'borderRadius': '50%',
  'pointerEvents': 'none',
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    transition: 'opacity var(--_chip-effects-motion)',
  },
  '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
} satisfies StyleObject;

export const chipDeleteSurface = css`
  ${deleteSurfaceStyles}
`;

const deleteStyles = {
  'flex': '0 0 var(--_chip-delete-width)',
  'inlineSize': 'var(--_chip-delete-width)',
  'paddingInline': 'var(--_chip-gap) calc(var(--_chip-delete-end) - var(--_outline-width))',
  'color': 'var(--_chip-icon)',
  // The invisible hit area stays separate from the 24px circular icon-button surface.
  '&::before': { display: 'none', opacity: 0 },
  ...privatePart(`&:focus-visible > .${chipDeleteSurface}`, {
    outline: `var(${chipTokens.focusIndicatorWidth}, 3px) solid var(${chipTokens.focusIndicatorColor}, ${color('secondary')})`,
    outlineOffset: 0,
  }),
  '@media (hover: hover)': {
    ...privatePart(
      `&:hover:not(:disabled):not([aria-disabled='true']):not(:focus-visible) > .${chipDeleteSurface}::before`,
      {
        opacity: 0.08,
      },
    ),
  },
  ...privatePart(
    `&:active:not(:disabled):not([aria-disabled='true']):not(:has([data-md3-ripple-ink])) > .${chipDeleteSurface}::before`,
    { opacity: 0.1 },
  ),
  '@media (forced-colors: active)': {
    ...privatePart(`&:focus-visible > .${chipDeleteSurface}`, { outlineColor: 'Highlight' }),
  },
} satisfies StyleObject;

export const chipDelete = css`
  ${deleteStyles}
`;

const leadingStyles = {
  display: 'flex',
  flexShrink: 0,
  overflow: 'hidden',
  color: 'var(--_chip-leading-icon)',
} satisfies StyleObject;

export const chipLeading = css`
  ${leadingStyles}
`;

// The check and label share one logical offset but keep their own clipping and text direction.
const contentFrameStyles = {
  'position': 'relative',
  'display': 'flex',
  'alignItems': 'center',
  'minInlineSize': 0,
  'insetInlineStart': 'var(--_chip-offset, 0px)',
  '@media (prefers-reduced-motion: no-preference)': { transition: 'inset-inline-start var(--_chip-spatial-motion)' },
} satisfies StyleObject;

export const chipContentFrame = css`
  ${contentFrameStyles}
`;

const glyphStyles = {
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'flexShrink': 0,
  'inlineSize': 'var(--_chip-icon-size)',
  'blockSize': 'var(--_chip-icon-size)',
  'fontSize': 'var(--_chip-icon-size)',
  'lineHeight': 1,
  'fill': 'currentColor',
  'transition': `opacity var(--_chip-effects-motion)`,
  '& > svg': { display: 'block', inlineSize: '100%', blockSize: '100%' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const chipGlyph = css`
  ${glyphStyles}
`;

const avatarStyles = {
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': `var(${chipTokens.avatarSize}, 24px)`,
  'blockSize': `var(${chipTokens.avatarSize}, 24px)`,
  'borderRadius': 'var(--md-sys-shape-corner-full, 9999px)',
  'overflow': 'hidden',
  'fontSize': 12,
  'backgroundColor': `var(${chipTokens.avatarContainerColor}, ${color('primaryContainer')})`,
  'color': `var(${chipTokens.avatarColor}, ${color('onPrimaryContainer')})`,
  '& > *': { inlineSize: '100%', blockSize: '100%', objectFit: 'cover', fontSize: 'inherit' },
} satisfies StyleObject;

export const chipAvatar = css`
  ${avatarStyles}
`;

const labelStyles = {
  display: 'block',
  minInlineSize: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
} satisfies StyleObject;

export const chipLabel = css`
  ${labelStyles}
`;

const trailingStyles = { ...glyphStyles, color: 'var(--_chip-icon)' } satisfies StyleObject;

export const chipTrailing = css`
  ${trailingStyles}
`;

const rootStyles = {
  ...shadowColors,
  'fontFamily': `var(${chipTokens.labelFontFamily}, ${labelTypography.fontFamily})`,
  'fontSize': `var(${chipTokens.labelFontSize}, ${labelTypography.fontSize})`,
  'lineHeight': `var(${chipTokens.labelLineHeight}, ${labelTypography.lineHeight})`,
  'fontWeight': `var(${chipTokens.labelFontWeight}, ${labelTypography.fontWeight})`,
  'letterSpacing': `var(${chipTokens.labelLetterSpacing}, ${labelTypography.letterSpacing})`,
  '--_chip-spatial-motion': motion('spatial'),
  '--_chip-effects-motion': motion('effects'),
  '--_outline-width': `var(${chipTokens.outlineWidth}, 1px)`,
  '--_chip-height': `var(${chipTokens.height}, 32px)`,
  '--_chip-touch-target': `var(${chipTokens.touchTargetSize}, 48px)`,
  '--_chip-gap': `var(${chipTokens.contentGap}, 8px)`,
  '--_chip-icon-size': `var(${chipTokens.iconSize}, 18px)`,
  '--_chip-padding-start': componentValue(
    [chipTokens.paddingInlineStart, chipTokens.paddingInline],
    'var(--_chip-start)',
    [],
  ),
  '--_chip-padding-end': componentValue(
    [chipTokens.paddingInlineEnd, chipTokens.paddingInline],
    'var(--_chip-end)',
    [],
  ),
  '--_chip-delete-end': componentValue([chipTokens.paddingInlineEnd, chipTokens.paddingInline], '8px', []),
  '--_chip-delete-content': 'calc(var(--_chip-icon-size) + var(--_chip-gap) + var(--_chip-delete-end))',
  '--_chip-delete-width': 'calc(max(var(--_chip-touch-target), var(--_chip-delete-content)) - var(--_outline-width))',
  '--_chip-bg': `var(${chipTokens.containerColor}, transparent)`,
  '--_chip-fg': `var(${chipTokens.labelColor}, ${color('onSurfaceVariant')})`,
  '--_chip-icon': `var(${chipTokens.iconColor}, ${color('primary')})`,
  '--_chip-leading-icon': 'var(--_chip-icon)',
  '--_chip-border': `var(${chipTokens.outlineColor}, ${color('outlineVariant')})`,
  '--_chip-elevation': `var(${chipTokens.elevation}, none)`,
  '--_chip-radius': `var(${chipTokens.containerShape}, var(--md-sys-shape-corner-small, 8px))`,
  '--_chip-start': '16px',
  '--_chip-end': '16px',
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'boxSizing': 'border-box',
  'blockSize': 'var(--_chip-height)',
  'maxInlineSize': '100%',
  'minInlineSize': `var(${chipTokens.minWidth}, 48px)`,
  'flexShrink': 0,
  'verticalAlign': 'middle',
  'border': 'var(--_outline-width) solid var(--_chip-border)',
  'borderRadius': 'var(--_chip-radius)',
  'backgroundColor': 'var(--_chip-bg)',
  'color': 'var(--_chip-fg)',
  'boxShadow': 'var(--_chip-elevation)',
  'isolation': 'isolate',
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 'calc(-1 * var(--_outline-width))',
    borderRadius: 'inherit',
    backgroundColor: 'var(--_chip-fg)',
    opacity: 0,
    pointerEvents: 'none',
    transition: 'opacity var(--_chip-effects-motion)',
  },
  'transition': `border-radius var(--_chip-spatial-motion), background-color var(--_chip-effects-motion), color var(--_chip-effects-motion), box-shadow var(--_chip-effects-motion)`,
  [`&:where(.${chipClasses.kindAssist})` as const]: {
    '--_chip-fg': `var(${chipTokens.labelColor}, ${color('onSurface')})`,
  },
  [`&:where(.${chipClasses.kindInput})` as const]: {
    '--_chip-icon': `var(${chipTokens.iconColor}, ${color('onSurfaceVariant')})`,
    '--_chip-start': '12px',
    '--_chip-end': '12px',
  },
  [`&:where(.${chipClasses.elevated})` as const]: {
    '--_chip-bg': componentValue(
      [chipTokens.elevatedContainerColor, chipTokens.containerColor],
      color('surfaceContainerLow'),
      [],
    ),
    '--_chip-border': `var(${chipTokens.outlineColor}, transparent)`,
    '--_chip-elevation': `var(${chipTokens.elevation}, ${elevation1})`,
  },
  [`&:where(.${chipClasses.hasLeadingIcon}, .${chipClasses.kindFilter})` as const]: {
    '--_chip-start': '8px',
  },
  [`&:where(.${chipClasses.hasAvatar})` as const]: { '--_chip-start': '4px' },
  [`&:where(.${chipClasses.hasTrailingIcon})` as const]: {
    '--_chip-end': '8px',
    '--_chip-label-end': 'var(--_chip-gap)',
  },
  [`&:where(.${chipClasses.removable})` as const]: {
    '--_chip-end': '0px',
    '--_chip-label-end':
      'calc(var(--_chip-gap) + max(0px, var(--_chip-touch-target) - var(--_chip-delete-content)) / 2)',
    '--_chip-primary-width': 'var(--_chip-touch-target)',
    'minInlineSize': `max(var(${chipTokens.minWidth}, 48px), var(--_chip-primary-width) + var(--_chip-delete-width) + var(--_outline-width))`,
    [`&:where(:has(> .${chipClasses.passive}))` as const]: {
      '--_chip-primary-width': 'calc(24px + var(--_outline-width))',
    },
  },
  [`&:where(.${chipClasses.selected})` as const]: {
    '--_chip-bg': componentValue(
      [chipTokens.selectedContainerColor, chipTokens.containerColor],
      color('secondaryContainer'),
      [],
    ),
    '--_chip-fg': componentValue(
      [chipTokens.selectedLabelColor, chipTokens.labelColor],
      color('onSecondaryContainer'),
      [],
    ),
    '--_chip-icon': `var(${chipTokens.iconColor}, ${color('onSecondaryContainer')})`,
    '--_chip-border': `var(${chipTokens.outlineColor}, transparent)`,
    '--_chip-radius': componentValue(
      [chipTokens.selectedShape, chipTokens.containerShape],
      'var(--md-sys-shape-corner-small, 8px)',
      [],
    ),
  },
  [`&:where(.${chipClasses.kindInput}.${chipClasses.selected})` as const]: {
    '--_chip-leading-icon': `var(${chipTokens.iconColor}, ${color('primary')})`,
  },
  [`&:where(.${chipClasses.shapeExpressive})` as const]: {
    '--_chip-radius': componentValue(
      [chipTokens.expressiveShape, chipTokens.containerShape],
      'var(--md-sys-shape-corner-medium, 12px)',
      [],
    ),
  },
  [`&:where(.${chipClasses.shapeExpressive}.${chipClasses.selected})` as const]: {
    '--_chip-radius': componentValue(
      [chipTokens.selectedShape, chipTokens.containerShape],
      'min(var(--md-sys-shape-corner-full, 9999px), calc(var(--_chip-height) / 2))',
      [],
    ),
  },
  [`&:where(.${chipClasses.shapeExpressive}:has(> ${controls}:active:not(:disabled):not([aria-disabled='true'])))` as const]:
    {
      '--_chip-radius': componentValue(
        [chipTokens.pressedShape, chipTokens.containerShape],
        'var(--md-sys-shape-corner-small, 8px)',
        [],
      ),
    },
  [`&:focus-visible, &:has(> .${chipClasses.action}:not(.${chipClasses.passive}):focus-visible)` as const]: {
    outline: `var(${chipTokens.focusIndicatorWidth}, 3px) solid var(${chipTokens.focusIndicatorColor}, ${color('secondary')})`,
    outlineOffset: `var(${chipTokens.focusIndicatorOffset}, 2px)`,
  },
  [`&:focus-visible::before, &:has(> ${controls}:focus-visible:not(:disabled):not([aria-disabled='true']))::before` as const]:
    {
      opacity: 0.1,
    },
  [`&:where(.${chipClasses.kindInput}:has(> ${controls}:is(:focus-visible, :active)))` as const]: {
    '--_chip-leading-icon': `var(${chipTokens.iconColor}, ${color('primary')})`,
  },
  [`&:where(.${chipClasses.outlined}:not(.${chipClasses.selected}):has(> ${controls}:focus-visible), :focus-visible)` as const]:
    {
      '--_chip-border': `var(${chipTokens.outlineColor}, ${color('onSurfaceVariant')})`,
    },
  [`&:where(.${chipClasses.kindAssist}.${chipClasses.outlined}:has(> ${controls}:focus-visible))` as const]: {
    '--_chip-border': `var(${chipTokens.outlineColor}, ${color('onSurface')})`,
  },
  [`&:where(.${chipClasses.dragged}:not(.${chipClasses.disabled}))` as const]: {
    '--_chip-elevation': componentValue([chipTokens.draggedElevation, chipTokens.elevation], elevation4, []),
  },
  [`&:where(.${chipClasses.dragged})::after` as const]: {
    content: "''",
    position: 'absolute',
    inset: 'calc(-1 * var(--_outline-width))',
    borderRadius: 'inherit',
    backgroundColor: 'var(--_chip-fg)',
    opacity: 0.16,
    pointerEvents: 'none',
  },
  [`&:where(.${chipClasses.kindInput}.${chipClasses.dragged})` as const]: {
    '--_chip-icon': `var(${chipTokens.iconColor}, ${color('primary')})`,
    '--_chip-leading-icon': `var(${chipTokens.iconColor}, var(--_chip-fg))`,
  },
  '@media (hover: hover)': {
    [`&:where(.${chipClasses.elevated}:hover:not(.${chipClasses.disabled}):not(:has(> ${controls}:disabled)))` as const]:
      {
        '--_chip-elevation': componentValue([chipTokens.hoverElevation, chipTokens.elevation], elevation2, []),
      },
    [`&:where(.${chipClasses.kindFilter}.${chipClasses.outlined}.${chipClasses.selected}:hover:not(.${chipClasses.disabled}):not(:has(> ${controls}:disabled)))` as const]:
      {
        '--_chip-elevation': componentValue([chipTokens.hoverElevation, chipTokens.elevation], elevation1, []),
      },
    [`&:where(.${chipClasses.kindInput}:not(.${chipClasses.selected}):not(.${chipClasses.disabled}):not(.${chipClasses.readOnly}):hover)` as const]:
      {
        '--_chip-leading-icon': `var(${chipTokens.iconColor}, ${color('primary')})`,
      },
    [`&:where(.${chipClasses.dragged}:not(.${chipClasses.disabled}))` as const]: {
      '--_chip-elevation': componentValue([chipTokens.draggedElevation, chipTokens.elevation], elevation4, []),
    },
  },
  [`&:where(.${chipClasses.elevated}:has(> ${controls}:is(:active, :focus-visible)))` as const]: {
    '--_chip-elevation': `var(${chipTokens.elevation}, ${elevation1})`,
  },
  [`&:where(.${chipClasses.kindFilter}.${chipClasses.outlined}:has(> ${controls}:is(:active, :focus-visible)))` as const]:
    {
      '--_chip-elevation': `var(${chipTokens.elevation}, none)`,
    },
  // Keep unavailable colors stronger than nonessential type/selection predicates, including
  // input selected-leading color and a disabled ChipSet containing passive tokens.
  [`&.${chipClasses.disabled}, &:has(> ${controls}:disabled), &:is(.${chipSetClasses.root}[data-disabled] .${chipClasses.root})` as const]:
    {
      '--_chip-bg': componentValue([chipTokens.disabledContainerColor, chipTokens.containerColor], 'transparent', []),
      '--_chip-fg': componentValue(
        [chipTokens.disabledLabelColor, chipTokens.labelColor],
        `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
        [],
      ),
      '--_chip-icon': componentValue([chipTokens.disabledIconColor, chipTokens.iconColor], 'var(--_chip-fg)', []),
      '--_chip-leading-icon': 'var(--_chip-icon)',
      '--_chip-border': componentValue(
        [chipTokens.disabledOutlineColor, chipTokens.outlineColor],
        `color-mix(in srgb, ${color('onSurface')} 12%, transparent)`,
        [],
      ),
      '--_chip-elevation': 'none',
      [`&:where(.${chipClasses.elevated}), &:where(.${chipClasses.selected})` as const]: {
        '--_chip-bg': componentValue(
          [chipTokens.disabledContainerColor, chipTokens.containerColor],
          `color-mix(in srgb, ${color('onSurface')} 12%, transparent)`,
          [],
        ),
        '--_chip-border': componentValue([chipTokens.disabledOutlineColor, chipTokens.outlineColor], 'transparent', []),
      },
      [`& .${chipClasses.avatar}` as const]: { opacity: 0.38 },
      '&::before, &::after': { display: 'none' },
    },
  [`&:where(.${chipClasses.kindFilter}) .${chipClasses.icon}` as const]: { opacity: 1 },
  [`& .${chipClasses.selectedIcon}` as const]: { position: 'absolute', inset: 0, opacity: 0 },
  [`&:where(.${chipClasses.kindFilter}.${chipClasses.selected}) .${chipClasses.icon}` as const]: { opacity: 0 },
  [`&:where(.${chipClasses.kindFilter}.${chipClasses.selected}) .${chipClasses.selectedIcon}` as const]: { opacity: 1 },
  // Keep the selected footprint. Center the idle label between the start edge and the
  // trailing glyph (or end edge) without letting the spring change the wrapping width.
  [`&:where(.${chipClasses.kindFilter}:not(.${chipClasses.hasLeadingIcon}):not(.${chipClasses.selected}))` as const]: {
    '--_chip-offset':
      'calc((var(--_chip-label-end, var(--_chip-padding-end)) - var(--_chip-padding-start) - var(--_chip-icon-size) - var(--_chip-gap)) / 2)',
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &::before': { transition: 'none' } },
  '@media (forced-colors: active)': {
    '--_chip-bg': 'Canvas',
    '--_chip-fg': 'ButtonText',
    '--_chip-icon': 'ButtonText',
    '--_chip-border': 'ButtonText',
    'forcedColorAdjust': 'none',
    [`&:where(.${chipClasses.kindAssist}), &:where(.${chipClasses.kindInput}), &:where(.${chipClasses.elevated})` as const]:
      {
        '--_chip-bg': 'Canvas',
        '--_chip-fg': 'ButtonText',
        '--_chip-icon': 'ButtonText',
        '--_chip-leading-icon': 'ButtonText',
        '--_chip-border': 'ButtonText',
        '--_chip-elevation': 'none',
      },
    [`&:where(.${chipClasses.selected}), &:where(.${chipClasses.kindInput}.${chipClasses.selected})` as const]: {
      '--_chip-bg': 'Highlight',
      '--_chip-fg': 'HighlightText',
      '--_chip-icon': 'HighlightText',
      '--_chip-leading-icon': 'HighlightText',
    },
    [`&.${chipClasses.disabled}, &:has(> ${controls}:disabled), &:is(.${chipSetClasses.root}[data-disabled] .${chipClasses.root})` as const]:
      {
        '--_chip-bg': 'Canvas',
        '--_chip-fg': 'GrayText',
        '--_chip-icon': 'GrayText',
        '--_chip-leading-icon': 'GrayText',
        '--_chip-border': 'GrayText',
      },
    [`&:focus-visible, &:has(> .${chipClasses.action}:not(.${chipClasses.passive}):focus-visible)` as const]: {
      outlineColor: 'Highlight',
    },
  },
} satisfies StyleObject;

export const chipRoot = css`
  ${rootStyles}
`;

const setStyles = {
  'display': 'flex',
  'alignItems': 'center',
  'flexWrap': 'wrap',
  'columnGap': `var(${chipSetTokens.columnGap}, 8px)`,
  'rowGap': `var(${chipSetTokens.rowGap}, 16px)`,
  'paddingBlock': `var(${chipSetTokens.paddingBlock}, 8px)`,
  '&[aria-orientation="vertical"]': { flexDirection: 'column', alignItems: 'flex-start' },
  '&:focus-visible': {
    outline: `var(${chipSetTokens.focusIndicatorWidth}, 3px) solid var(${chipSetTokens.focusIndicatorColor}, ${color('secondary')})`,
    outlineOffset: `var(${chipSetTokens.focusIndicatorOffset}, 3px)`,
  },
} satisfies StyleObject;

export const chipSet = css`
  ${setStyles}
`;
