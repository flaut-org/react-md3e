import { css } from '@linaria/core';
import { builtInMotion, conditionalMotion, panelDuration, panelTransition } from '../../../styles/bounded-motion';
import { color, motion, motionEasing } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { navigationAnatomyClasses } from '../navigation-anatomy.classes';

const portal = {
  position: 'relative',
  isolation: 'isolate',
  zIndex: 'var(--_navigation-panel-z-index, 1200)',
} satisfies StyleObject;
const backdrop = {
  'position': 'fixed',
  'inset': 0,
  'opacity': 1,
  'backgroundColor': `var(--_navigation-panel-backdrop-color, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
  'transition': `opacity ${motion('effects', 'default')}`,
  '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const viewport = {
  'position': 'fixed',
  'inset': 0,
  'display': 'flex',
  'alignItems': 'stretch',
  'direction': 'ltr',
  // The viewport masks entry; it must not scroll focused offscreen RTL content into view.
  'overflow': 'clip',
  'pointerEvents': 'none',
  '&[data-edge="left"]': { justifyContent: 'flex-start' },
  '&[data-edge="right"]': { justifyContent: 'flex-end' },
  '&[hidden]': { display: 'none' },
} satisfies StyleObject;
const drawerTiming = `${panelDuration} ${motionEasing('spatial', 'default')}`;
const drawerTransition = `--md3e-navigation-drawer-reveal ${drawerTiming}, --md3e-navigation-panel-swipe ${drawerTiming}`;
const drawerExit = `--md3e-navigation-drawer-reveal ${motion('effects')}, --md3e-navigation-panel-swipe ${motion('effects')}`;
const popup = {
  '@property --md3e-navigation-drawer-reveal': { syntax: '"<number>"', inherits: 'false', initialValue: '1' },
  '@property --md3e-navigation-panel-swipe': { syntax: '"<length>"', inherits: 'false', initialValue: '0px' },
  '--md3e-navigation-panel-swipe': 'var(--drawer-swipe-movement-x, 0px)',
  'position': 'relative',
  'pointerEvents': 'auto',
  'boxSizing': 'border-box',
  'outline': 'none',
  'inlineSize': 'var(--_navigation-panel-width, var(--md-navigation-drawer-width, 360px))',
  'maxInlineSize': 'var(--_navigation-panel-max-width, max(0px, calc(100vw - 56px)))',
  'blockSize': '100dvh',
  'overflow': 'hidden',
  'backgroundColor': `var(--_navigation-panel-container-color, ${color('surfaceContainerLow')})`,
  'color': `var(--_navigation-panel-color, ${color('onSurface')})`,
  'transform': 'translateX(var(--drawer-swipe-movement-x, 0px))',
  'transition': `transform ${drawerTiming}`,
  'boxShadow': `var(--_navigation-panel-elevation, 0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 1px 3px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  [`& > .${navigationAnatomyClasses.content}` as const]: { blockSize: '100%' },
  [`& > .${navigationAnatomyClasses.content} > .${navigationAnatomyClasses.root}` as const]: {
    inlineSize: '100%',
    maxInlineSize: '100%',
    blockSize: '100%',
    paddingBlockEnd: 'var(--_navigation-panel-padding-block-end, max(8px, env(safe-area-inset-bottom, 0px)))',
  },
  [`&.${navigationAnatomyClasses.railPaper}` as const]: {
    // Focusing the expanded item must not scroll the popup while its reveal width is still small.
    'overflow': 'clip',
    'inlineSize': 'var(--_navigation-panel-width, var(--md-navigation-rail-expanded-width, max-content))',
    'minInlineSize': 'var(--_navigation-panel-min-width, min(220px, max(0px, calc(100vw - 56px))))',
    'maxInlineSize': 'var(--_navigation-panel-max-width, min(360px, max(0px, calc(100vw - 56px))))',
    'interpolateSize': 'allow-keywords',
    'backgroundColor': `var(--_navigation-panel-container-color, ${color('surfaceContainer')})`,
    'boxShadow': `var(--_navigation-panel-elevation, 0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 2px 6px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
    // Width may spring past its target; the anchored swipe coordinate may not detach.
    'transition': `inline-size ${motion('spatial', 'default')}, min-inline-size ${motion('spatial', 'default')}, --md3e-navigation-panel-swipe ${motion('spatial', 'default')}`,
    '&[data-edge="left"], &[data-edge="left"]:is([data-starting-style], [data-ending-style])': {
      transform: 'translateX(clamp(-100%, var(--md3e-navigation-panel-swipe), 0px))',
    },
    '&[data-edge="right"], &[data-edge="right"]:is([data-starting-style], [data-ending-style])': {
      transform: 'translateX(clamp(0px, var(--md3e-navigation-panel-swipe), 100%))',
    },
    [`& > .${navigationAnatomyClasses.content} > .${navigationAnatomyClasses.root}` as const]: {
      minInlineSize: 'var(--_navigation-panel-min-width, min(220px, max(0px, calc(100vw - 56px))))',
    },
    '&:is([data-starting-style], [data-ending-style])[data-edge]': {
      inlineSize: 0,
      minInlineSize: 0,
    },
  },
  '&[data-edge="left"]': {
    'borderTopRightRadius': 'var(--_navigation-panel-shape, var(--md-sys-shape-corner-large, 16px))',
    'borderBottomRightRadius': 'var(--_navigation-panel-shape, var(--md-sys-shape-corner-large, 16px))',
    '&[data-starting-style], &[data-ending-style]': { transform: 'translateX(-100%)' },
  },
  '&[data-edge="right"]': {
    'borderTopLeftRadius': 'var(--_navigation-panel-shape, var(--md-sys-shape-corner-large, 16px))',
    'borderBottomLeftRadius': 'var(--_navigation-panel-shape, var(--md-sys-shape-corner-large, 16px))',
    '&[data-starting-style], &[data-ending-style]': { transform: 'translateX(100%)' },
  },
  [`&.${navigationAnatomyClasses.drawerPaper}` as const]: {
    // Keep the spatial spring, but project its pose onto this edge-attached surface's legal travel.
    '--md3e-navigation-drawer-reveal': '1',
    'transition': drawerTransition,
    [conditionalMotion]: { transition: panelTransition(drawerTransition) },
    '&[data-edge="left"]': {
      '&[data-swiping]': { translate: 'min(0px, -1 * var(--drawer-swipe-movement-x, 0px))' },
      'transform':
        'translateX(clamp(-100%, calc((clamp(0, var(--md3e-navigation-drawer-reveal), 1) - 1) * 100% + var(--md3e-navigation-panel-swipe)), 0px))',
    },
    '&[data-edge="right"]': {
      '&[data-swiping]': { translate: 'max(0px, -1 * var(--drawer-swipe-movement-x, 0px))' },
      'transform':
        'translateX(clamp(0px, calc((1 - clamp(0, var(--md3e-navigation-drawer-reveal), 1)) * 100% + var(--md3e-navigation-panel-swipe)), 100%))',
    },
    '&[data-starting-style], &[data-ending-style]': { '--md3e-navigation-drawer-reveal': '0' },
    '&[data-ending-style]': {
      transition: drawerExit,
      [conditionalMotion]: { transition: builtInMotion('fast-effects', `transform ${motion('effects')}`, drawerExit) },
    },
  },
  '&[data-swiping]': { transition: 'none', userSelect: 'none' },
  '&[hidden]': { display: 'none' },
  '@media (prefers-reduced-motion: reduce)': {
    [`&, &.${navigationAnatomyClasses.railPaper}, &.${navigationAnatomyClasses.drawerPaper}, &.${navigationAnatomyClasses.drawerPaper}[data-ending-style]` as const]:
      {
        transition: 'none',
      },
  },
  '@media (forced-colors: active)': { border: '1px solid CanvasText', backgroundColor: 'Canvas', boxShadow: 'none' },
} satisfies StyleObject;

export const navigationPortal = css`
  ${portal}
`;
export const navigationBackdrop = css`
  ${backdrop}
`;
export const navigationViewport = css`
  ${viewport}
`;
export const navigationPopup = css`
  ${popup}
`;
