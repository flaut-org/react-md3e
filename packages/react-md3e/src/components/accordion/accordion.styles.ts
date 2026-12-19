import { css } from '@linaria/core';
import { color, motion, typography } from '../../styles/theme-tokens';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { accordionClasses } from './accordion.classes';
import { accordionTokens } from './accordion.tokens';

const gutter = '--_md3e-accordion-gutter';
const shadowStart = '--_md3e-accordion-shadow-start';
const shadowEnd = '--_md3e-accordion-shadow-end';
const closedSelf = `&:not(.${accordionClasses.expanded})` as const;
const closed = `.${accordionClasses.root}:not(.${accordionClasses.expanded})` as const;
// Add a constant outside mask to the animated interior mask, never clipping native content.
const shadowMask = `linear-gradient(to right, #000 100vmax, transparent 100vmax, transparent calc(100% - 100vmax), #000 calc(100% - 100vmax)), linear-gradient(to bottom, rgb(0 0 0 / var(${shadowStart})) calc(100vmax + 1px), #000 calc(100vmax + 1px), #000 calc(100% - 100vmax - 1px), rgb(0 0 0 / var(${shadowEnd})) calc(100% - 100vmax - 1px))`;

const root = {
  ...typography('bodyMedium'),
  ...shadowColors,
  // WebKit jumps logical margins to their target while the shadow properties transition.
  // Drive both sides with one typed value so the geometry follows the spatial spring.
  [`@property ${gutter}` as const]: { syntax: '"<length-percentage>"', inherits: 'false', initialValue: '0px' },
  [gutter]: '0px',
  [`@property ${shadowStart}` as const]: { syntax: '"<number>"', inherits: 'true', initialValue: '1' },
  [`@property ${shadowEnd}` as const]: { syntax: '"<number>"', inherits: 'true', initialValue: '1' },
  [shadowStart]: '1',
  [shadowEnd]: '1',
  '--_accordion-elevation': 'none',
  'position': 'relative',
  'isolation': 'isolate',
  'display': 'block',
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'backgroundColor': `var(${accordionTokens.containerColor}, ${color('surfaceContainerLow')})`,
  'color': `var(${accordionTokens.contentColor}, ${color('onSurface')})`,
  'borderRadius': 0,
  'boxShadow': 'none',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    pointerEvents: 'none',
    borderRadius: 'inherit',
    boxShadow: `var(${accordionTokens.boxShadow}, var(--_accordion-elevation))`,
    maskImage: shadowMask,
    maskMode: 'alpha',
    maskClip: 'no-clip',
    maskOrigin: 'border-box',
    maskRepeat: 'no-repeat',
    maskSize: 'calc(100% + 200vmax) calc(100% + 200vmax)',
    maskPosition: 'center',
    maskComposite: 'add',
  },
  'marginBlock': `var(${gutter})`,
  'transition': `${gutter} var(${accordionTokens.heightTransition}, ${motion('spatial', 'default')}), ${shadowStart} ${motion('effects')}, ${shadowEnd} ${motion('effects')}`,
  [`&.${accordionClasses.rounded}` as const]: {
    borderRadius: `var(${accordionTokens.shape}, var(--md-sys-shape-corner-medium, 12px))`,
  },
  [`& + .${accordionClasses.root}.${accordionClasses.rounded}` as const]: {
    borderStartStartRadius: 0,
    borderStartEndRadius: 0,
  },
  [`&.${accordionClasses.rounded}:has(+ .${accordionClasses.root})` as const]: {
    borderEndStartRadius: 0,
    borderEndEndRadius: 0,
  },
  [`&.${accordionClasses.expanded}.${accordionClasses.rounded}` as const]: {
    borderRadius: `var(${accordionTokens.shape}, var(--md-sys-shape-corner-medium, 12px))`,
  },
  [`&.${accordionClasses.expanded}.${accordionClasses.gutters}` as const]: {
    [gutter]: `var(${accordionTokens.expandedSpacing}, 16px)`,
  },
  '&:first-child': { marginBlockStart: 0 },
  '&:last-child': { marginBlockEnd: 0 },
  [`${closedSelf}:has(+ ${closed})` as const]: { [shadowEnd]: '0' },
  [`${closedSelf} + ${closed}` as const]: { [shadowStart]: '0' },
  '&[data-elevation="1"]': { '--_accordion-elevation': elevationShadow(1) },
  '&[data-elevation="2"]': { '--_accordion-elevation': elevationShadow(2) },
  '&[data-elevation="3"]': { '--_accordion-elevation': elevationShadow(3) },
  '&[data-elevation="4"]': { '--_accordion-elevation': elevationShadow(4) },
  '&[data-elevation="5"]': { '--_accordion-elevation': elevationShadow(5) },
  '&[data-variant="outlined"]': {
    'border': `1px solid var(${accordionTokens.dividerColor}, ${color('outlineVariant')})`,
    'borderBlockStartColor': `color-mix(in srgb, var(${accordionTokens.dividerColor}, ${color('outlineVariant')} ) calc(var(${shadowStart}) * 100%), transparent)`,
    'borderBlockEndColor': `color-mix(in srgb, var(${accordionTokens.dividerColor}, ${color('outlineVariant')} ) calc(var(${shadowEnd}) * 100%), transparent)`,
    'boxShadow': 'none',
    '&::after': { boxShadow: 'none' },
  },
  '&[hidden]': { display: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    'backgroundColor': 'Canvas',
    'color': 'CanvasText',
    'border': '1px solid CanvasText',
    'borderBlockStartColor': `color-mix(in srgb, CanvasText calc(var(${shadowStart}) * 100%), transparent)`,
    'borderBlockEndColor': `color-mix(in srgb, CanvasText calc(var(${shadowEnd}) * 100%), transparent)`,
    'boxShadow': 'none',
    '&::after': { boxShadow: 'none' },
  },
} satisfies StyleObject;
const heading = { margin: 0, font: 'inherit', borderRadius: 'inherit' } satisfies StyleObject;
const transition = {
  'height': 'var(--collapsible-panel-height)',
  'overflow': 'hidden',
  'transition': `height var(${accordionTokens.heightTransition}, ${motion('spatial', 'default')})`,
  '&[hidden]': { display: 'none' },
  '&[data-starting-style], &[data-ending-style]': { height: 0 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const region = { display: 'flow-root', minInlineSize: 0 } satisfies StyleObject;

export const accordionRoot = css`
  ${root}
`;
export const accordionHeading = css`
  ${heading}
`;
export const accordionTransition = css`
  ${transition}
`;
export const accordionRegion = css`
  ${region}
`;
