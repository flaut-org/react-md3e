import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import { shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { menuClasses } from './menu.classes';
import { menuDividerTokens } from './menu-divider/menu-divider.tokens';
import { menuGroupClasses } from './menu-group/menu-group.classes';
import { menuGroupTokens } from './menu-group/menu-group.tokens';
import { menuRadioGroupClasses } from './menu-radio-group/menu-radio-group.classes';
import { menuSubmenuClasses } from './menu-submenu/menu-submenu.classes';
import { menuSubmenuTokens } from './menu-submenu/menu-submenu.tokens';
import { menuTokens } from './menu.tokens';

const triggerStyles = {
  '&[data-popup-open]': {
    borderRadius: componentValue([menuTokens.triggerOpenShape], 'var(--_pressed)'),
    backgroundImage: componentValue(
      [menuTokens.triggerOpenStateLayer],
      'linear-gradient(color-mix(in srgb, currentColor 10%, transparent), color-mix(in srgb, currentColor 10%, transparent))',
    ),
  },
} satisfies StyleObject;

export const menuTrigger = css`
  ${triggerStyles}
`;

const portalStyles = {
  position: 'relative',
  zIndex: componentValue([menuTokens.zIndex], '1400'),
  isolation: 'isolate',
} satisfies StyleObject;

export const menuPortal = css`
  ${portalStyles}
`;

const positionerStyles = {
  ...shadowColors,
  'zIndex': componentValue([menuTokens.zIndex], '1400'),
  'maxInlineSize': 'var(--available-width)',
  'outline': 'none',
  '&[hidden]': { display: 'none' },
  [`&.${menuClasses.layoutGrouped}` as const]: {
    filter: componentValue(
      [menuTokens.groupedFilter],
      'drop-shadow(0 1px 3px var(--_shadow-key)) drop-shadow(0 4px 8px var(--_shadow-ambient))',
    ),
  },
  '@media (forced-colors: active)': {
    [`&.${menuClasses.layoutGrouped}` as const]: { filter: componentValue([menuTokens.groupedFilter], 'none') },
  },
} satisfies StyleObject;

export const menuPositioner = css`
  ${positionerStyles}
`;

const popupStyles = {
  '--_menu-focus-color': color('secondary'),
  '&[data-variant="vibrant"]': { '--_menu-focus-color': 'currentColor' },
  [`&:has(.${menuSubmenuClasses.trigger}[data-popup-open]):not(:focus-within):not(:hover)` as const]: {
    '--_menu-radius': 'var(--md-sys-shape-corner-small, 8px)',
    '--_menu-effective-radius': componentValue(
      [menuTokens.inactiveContainerShape, menuTokens.containerShape],
      'var(--md-sys-shape-corner-small, 8px)',
    ),
  },
} satisfies StyleObject;

export const menuPopup = css`
  ${popupStyles}
`;

const backdropStyles = {
  'position': 'fixed',
  'inset': 0,
  'pointerEvents': 'none',
  'backgroundColor': componentValue([menuTokens.backdropColor], 'transparent'),
  '&[hidden]': { display: 'none' },
} satisfies StyleObject;

export const menuBackdrop = css`
  ${backdropStyles}
`;

const groupedGroup =
  `&:is(.${menuClasses.paper}.${menuClasses.layoutGrouped} > :is(.${menuGroupClasses.root}, .${menuRadioGroupClasses.root}))` as const;

const groupStyles = {
  ...nativeHidden,
  'display': 'flex',
  'flexDirection': 'column',
  'gap': `var(${menuGroupTokens.gap}, 2px)`,
  'flexShrink': 0,
  'transition': `border-radius ${motion('spatial')}`,
  [groupedGroup]: {
    '--_menu-group-effective-padding': `var(${menuGroupTokens.groupedPadding}, 4px)`,
    '--_menu-group-effective-outer-shape': `var(${menuGroupTokens.groupedOuterShape}, var(--_menu-effective-radius, var(--_menu-radius)))`,
    '--_menu-item-start-radius': 'var(--md-sys-shape-corner-extra-small, 4px)',
    '--_menu-item-end-radius': 'var(--md-sys-shape-corner-extra-small, 4px)',
    'padding': 'var(--_menu-group-effective-padding)',
    'backgroundColor': `var(${menuGroupTokens.groupedContainerColor}, var(--_menu-container))`,
    'borderRadius': `var(${menuGroupTokens.groupedInnerShape}, var(--md-sys-shape-corner-small, 8px))`,
  },
  [`${groupedGroup}:first-child` as const]: {
    '--_menu-item-start-radius':
      'max(4px, calc(var(--_menu-group-effective-outer-shape) - var(--_menu-group-effective-padding)))',
    'borderStartStartRadius': 'var(--_menu-group-effective-outer-shape)',
    'borderStartEndRadius': 'var(--_menu-group-effective-outer-shape)',
  },
  [`${groupedGroup}:last-child` as const]: {
    '--_menu-item-end-radius':
      'max(4px, calc(var(--_menu-group-effective-outer-shape) - var(--_menu-group-effective-padding)))',
    'borderEndStartRadius': 'var(--_menu-group-effective-outer-shape)',
    'borderEndEndRadius': 'var(--_menu-group-effective-outer-shape)',
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    [groupedGroup]: {
      outline: '1px solid CanvasText',
      outlineOffset: -1,
    },
  },
} satisfies StyleObject;

export const menuGroup = css`
  ${groupStyles}
`;

const groupLabelTypography = typography('labelMedium');
const groupLabelStyles = {
  fontFamily: `var(${menuGroupTokens.labelFontFamily}, ${groupLabelTypography.fontFamily})`,
  fontSize: `var(${menuGroupTokens.labelFontSize}, ${groupLabelTypography.fontSize})`,
  lineHeight: `var(${menuGroupTokens.labelLineHeight}, ${groupLabelTypography.lineHeight})`,
  fontWeight: `var(${menuGroupTokens.labelFontWeight}, ${groupLabelTypography.fontWeight})`,
  letterSpacing: `var(${menuGroupTokens.labelLetterSpacing}, ${groupLabelTypography.letterSpacing})`,
  overflowWrap: 'anywhere',
  paddingBlock: `var(${menuGroupTokens.labelPaddingBlock}, 8px)`,
  paddingInline: `var(${menuGroupTokens.labelPaddingInline}, 16px)`,
  color: `var(${menuGroupTokens.labelColor}, var(--_menu-supporting))`,
} satisfies StyleObject;

export const menuGroupLabel = css`
  ${groupLabelStyles}
`;

const dividerStyles = {
  'blockSize': `var(${menuDividerTokens.thickness}, 1px)`,
  'flexShrink': 0,
  'marginBlock': `var(${menuDividerTokens.marginBlock}, 8px)`,
  'marginInline': `var(${menuDividerTokens.marginInline}, 12px)`,
  'backgroundColor': `var(${menuDividerTokens.color}, ${color('outlineVariant')})`,
  '@media (forced-colors: active)': { backgroundColor: 'CanvasText' },
} satisfies StyleObject;

export const menuDivider = css`
  ${dividerStyles}
`;

const arrowStyles = {
  display: 'block',
  inlineSize: `var(${menuSubmenuTokens.arrowSize}, var(${menuSubmenuTokens.iconSize}, 20px))`,
  blockSize: `var(${menuSubmenuTokens.arrowSize}, var(${menuSubmenuTokens.iconSize}, 20px))`,
  fill: `var(${menuSubmenuTokens.arrowColor}, currentColor)`,
  transform: 'var(--_menu-arrow-transform)',
} satisfies StyleObject;

export const menuArrow = css`
  ${arrowStyles}
`;
