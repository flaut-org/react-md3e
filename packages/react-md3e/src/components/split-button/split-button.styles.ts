import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import { motion } from '../../styles/theme-tokens';
import { createMotion } from '../../theme/create-motion';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonTokens } from '../button/button.tokens';
import { splitButtonClasses } from './split-button.classes';
import { splitButtonTokens } from './split-button.tokens';

const chevronSize = componentValue([buttonTokens.iconSize, splitButtonTokens.iconSize], 'var(--_split-chevron-size)');
const trailingPadding = componentValue(
  [buttonTokens.paddingInline, splitButtonTokens.menuButtonPaddingInline],
  'var(--_split-trailing-padding)',
);
const outerShape = componentValue(
  [buttonTokens.containerShape, splitButtonTokens.outerShape],
  'min(var(--md-sys-shape-corner-full, 9999px), calc(var(--_height) / 2))',
);
const innerShape = componentValue([buttonTokens.containerShape, splitButtonTokens.innerShape], 'var(--_split-inner)');
const interactiveInnerShape = componentValue(
  [
    buttonTokens.pressedShape,
    buttonTokens.containerShape,
    splitButtonTokens.interactiveInnerShape,
    splitButtonTokens.innerShape,
  ],
  'var(--_split-interactive-inner)',
);

// MD3/AndroidX SplitButton*Tokens v18_0_18. Numerical data; sources/adaptations in docs/components/split-button.md.
const rootStyles = {
  '--_split-leading-start': '16px',
  '--_split-leading-end': '12px',
  '--_split-trailing-padding': '13px',
  '--_split-chevron-size': '22px',
  '--_split-inner': 'var(--md-sys-shape-corner-extra-small, 4px)',
  '--_split-interactive-inner': 'var(--md-sys-shape-corner-medium, 12px)',
  '--_split-icon-offset': '-1px',
  '--_split-icon-direction': '1',
  '--_split-expanded-angle': '180deg',
  'display': 'inline-flex',
  'alignItems': 'stretch',
  'verticalAlign': 'middle',
  'maxInlineSize': '100%',
  'gap': componentValue([splitButtonTokens.gap], '2px'),
  ...nativeHidden,
  '&:dir(rtl)': { '--_split-icon-direction': '-1', '--_split-expanded-angle': '-180deg' },
  [`&.${splitButtonClasses.fullWidth}` as const]: { display: 'flex', inlineSize: '100%' },
  [`&.${splitButtonClasses.sizeExtraSmall}` as const]: {
    '--_split-leading-start': '12px',
    '--_split-leading-end': '10px',
    '--_split-interactive-inner': 'var(--md-sys-shape-corner-small, 8px)',
  },
  [`&.${splitButtonClasses.sizeMedium}` as const]: {
    '--_split-leading-start': '24px',
    '--_split-leading-end': '24px',
    '--_split-trailing-padding': '15px',
    '--_split-chevron-size': '26px',
    '--_split-icon-offset': '-2px',
  },
  [`&.${splitButtonClasses.sizeLarge}` as const]: {
    '--_split-leading-start': '48px',
    '--_split-leading-end': '48px',
    '--_split-trailing-padding': '29px',
    '--_split-chevron-size': '38px',
    '--_split-inner': 'var(--md-sys-shape-corner-small, 8px)',
    '--_split-interactive-inner': 'var(--md-sys-shape-corner-large-increased, 20px)',
    '--_split-icon-offset': '-3px',
  },
  [`&.${splitButtonClasses.sizeExtraLarge}` as const]: {
    '--_split-leading-start': '64px',
    '--_split-leading-end': '64px',
    '--_split-trailing-padding': '43px',
    '--_split-chevron-size': '50px',
    '--_split-inner': 'var(--md-sys-shape-corner-medium, 12px)',
    '--_split-interactive-inner': 'var(--md-sys-shape-corner-large-increased, 20px)',
    '--_split-icon-offset': '-6px',
  },
} satisfies StyleObject;

export const splitButtonRoot = css`
  ${rootStyles}
`;

const actionStyles = {
  [`&.${splitButtonClasses.button}` as const]: {
    '--_split-outer': outerShape,
    '--_split-current-inner': innerShape,
    '--_radius': 'var(--_split-outer) var(--_split-current-inner) var(--_split-current-inner) var(--_split-outer)',
    '--_pressed': 'var(--_radius)',
    'flex': '1 1 auto',
    'paddingInlineStart': `calc(${componentValue([buttonTokens.paddingInline, splitButtonTokens.primaryPaddingInlineStart], 'var(--_split-leading-start)')} - var(--_outline-width))`,
    'paddingInlineEnd': `calc(${componentValue([buttonTokens.paddingInline, splitButtonTokens.primaryPaddingInlineEnd], 'var(--_split-leading-end)')} - var(--_outline-width))`,
  },
  [`&.${splitButtonClasses.button}:dir(rtl)` as const]: {
    '--_radius': 'var(--_split-current-inner) var(--_split-outer) var(--_split-outer) var(--_split-current-inner)',
  },
  '&:is(:focus-visible, :active):not(:disabled)': { '--_split-current-inner': interactiveInnerShape },
  '@media (hover: hover)': {
    '&:hover:not(:disabled)': { '--_split-current-inner': interactiveInnerShape },
  },
} satisfies StyleObject;

export const splitButtonAction = css`
  ${actionStyles}
`;

const menuButtonStyles = {
  [`&.${splitButtonClasses.menuButton}` as const]: {
    '--_split-outer': outerShape,
    '--_split-current-inner': innerShape,
    '--_radius': 'var(--_split-current-inner) var(--_split-outer) var(--_split-outer) var(--_split-current-inner)',
    '--_pressed': 'var(--_radius)',
    'flex': '0 0 auto',
    'blockSize': 'auto',
    'inlineSize': `calc(${chevronSize} + 2 * ${trailingPadding})`,
    'paddingInline': `calc(${trailingPadding} - var(--_outline-width))`,
  },
  [`&.${splitButtonClasses.menuButton}:dir(rtl)` as const]: {
    '--_radius': 'var(--_split-outer) var(--_split-current-inner) var(--_split-current-inner) var(--_split-outer)',
  },
  [`&.${splitButtonClasses.menuButton}[data-popup-open]` as const]: {
    '--_split-current-inner': componentValue(
      [buttonTokens.containerShape, splitButtonTokens.expandedInnerShape, splitButtonTokens.innerShape],
      'var(--_split-outer)',
    ),
    '--_split-open-icon-offset': '0px',
    '--_split-icon-angle': 'var(--_split-expanded-angle)',
  },
  '&:focus-visible:not([data-popup-open]):not(:disabled), &:active:not(:disabled)': {
    '--_split-current-inner': interactiveInnerShape,
  },
  '@media (hover: hover)': {
    '&:hover:not([data-popup-open]):not(:disabled)': { '--_split-current-inner': interactiveInnerShape },
  },
} satisfies StyleObject;

export const splitButtonMenuButton = css`
  ${menuButtonStyles}
`;

// The specification requires standard motion for rotation, even inside an expressive theme.
// Sampling happens during CSS extraction; only the chevron's existing token scope is overridden.
const standardSpring = createMotion('standard').motion.fast.spatial;
const chevronStyles = {
  '--md-sys-motion-spring-fast-spatial-damping': String(standardSpring.damping),
  '--md-sys-motion-spring-fast-spatial-stiffness': String(standardSpring.stiffness),
  '--md-sys-motion-spring-fast-spatial-duration': `${standardSpring.duration}ms`,
  '--md-sys-motion-spring-fast-spatial-easing': standardSpring.easing,
  'display': 'block',
  'inlineSize': chevronSize,
  'blockSize': chevronSize,
  'fill': 'none',
  'stroke': 'currentColor',
  'strokeWidth': componentValue([splitButtonTokens.iconStrokeWidth], '2'),
  'transform': `translateX(calc(var(--_split-open-icon-offset, ${componentValue([splitButtonTokens.closedIconOffset], 'var(--_split-icon-offset)')}) * var(--_split-icon-direction))) rotate(var(--_split-icon-angle, 0deg))`,
  'transition': `transform ${motion('spatial')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const splitButtonChevron = css`
  ${chevronStyles}
`;
