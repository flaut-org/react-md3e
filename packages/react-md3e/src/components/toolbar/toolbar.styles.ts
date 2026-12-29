import { css } from '@linaria/core';
import { color, motion, motionDuration } from '../../styles/theme-tokens';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import defaultTheme from '../../theme/default-theme.generated.json';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonClasses } from '../button/button.classes';
import { fabButtonClasses } from '../fab-button/fab-button.classes';
import { toolbarOverflowClasses } from './toolbar-overflow/toolbar-overflow.classes';
import { toolbarClasses } from './toolbar.classes';
import { toolbarTokens } from './toolbar.tokens';

const compactQuery = `@container (width < ${defaultTheme.breakpoints.sm}px)` as const;
const regionSelector =
  `:is(.${toolbarClasses.leading}, .${toolbarClasses.middle}, .${toolbarClasses.primaryAction}, .${toolbarClasses.trailing})` as const;
const collapsibleRegionSelector =
  `:is(.${toolbarClasses.leading}, .${toolbarClasses.middle}, .${toolbarClasses.trailing})` as const;
const adjacentFabSelector =
  `& > .${toolbarClasses.controls} > .${toolbarClasses.fab} .${fabButtonClasses.root}` as const;
const compactStyles = {
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.alignResponsive} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > ${regionSelector})` as const]:
    { flexGrow: 1, justifyContent: 'space-evenly' },
} satisfies StyleObject;
const responsive: Readonly<Partial<Record<`@container ${string}`, StyleObject>>> = {
  [compactQuery]: compactStyles,
};

// MD3 toolbar tokens v34.0.0; geometry/color provenance and web adaptations: docs/components/toolbar.md.
const rootStyles = {
  ...shadowColors,
  '--_toolbar-container': `var(${toolbarTokens.containerColor}, ${color('surfaceContainer')})`,
  '--_toolbar-content': `var(${toolbarTokens.contentColor}, ${color('primary')})`,
  '--_toolbar-selected-container': `var(${toolbarTokens.selectedContainerColor}, ${color('secondaryContainer')})`,
  '--_toolbar-selected-content': `var(${toolbarTokens.selectedContentColor}, ${color('onSecondaryContainer')})`,
  '--_toolbar-fab-container': `var(${toolbarTokens.fabContainerColor}, ${color('secondaryContainer')})`,
  '--_toolbar-fab-content': `var(${toolbarTokens.fabContentColor}, ${color('onSecondaryContainer')})`,
  '--_toolbar-padding': `var(${toolbarTokens.dockedContainerPadding}, 16px)`,
  '--_toolbar-size': `var(${toolbarTokens.containerSize}, 64px)`,
  '--_toolbar-gap': `var(${toolbarTokens.itemSpacing}, 4px)`,
  '--_toolbar-margin': `var(${toolbarTokens.externalMargin}, 16px)`,
  '--_toolbar-shadow': `var(${toolbarTokens.containerShadow}, none)`,
  '--_toolbar-radius': `var(${toolbarTokens.dockedContainerShape}, 0px)`,
  '--_md3e-context-icon-button-standard-color': 'var(--_toolbar-content)',
  '--_md3e-context-icon-button-standard-selected-color': 'var(--_toolbar-content)',
  '--_md3e-context-icon-button-tonal-container-color': 'transparent',
  '--_md3e-context-icon-button-tonal-color': 'var(--_toolbar-content)',
  '--_md3e-context-icon-button-tonal-selected-container-color': 'var(--_toolbar-selected-container)',
  '--_md3e-context-icon-button-tonal-selected-color': 'var(--_toolbar-selected-content)',
  '--_md3e-context-icon-button-filled-unselected-container-color': 'transparent',
  '--_md3e-context-icon-button-filled-unselected-color': 'var(--_toolbar-content)',
  '--_md3e-context-button-text-color': 'var(--_toolbar-content)',
  '--_md3e-context-button-tonal-container-color': 'transparent',
  '--_md3e-context-button-tonal-color': 'var(--_toolbar-content)',
  '--_md3e-context-button-tonal-selected-container-color': 'var(--_toolbar-selected-container)',
  '--_md3e-context-button-tonal-selected-color': 'var(--_toolbar-selected-content)',
  '--_md3e-context-button-filled-unselected-container-color': 'transparent',
  '--_md3e-context-button-filled-unselected-color': 'var(--_toolbar-content)',
  'position': 'relative',
  'boxSizing': 'border-box',
  'inlineSize': 'max-content',
  'maxInlineSize': '100%',
  'minInlineSize': 0,
  'color': 'var(--_toolbar-content)',
  'isolation': 'isolate',
  [`&.${toolbarClasses.vibrant}` as const]: {
    '--_toolbar-container': `var(${toolbarTokens.containerColor}, ${color('primaryContainer')})`,
    '--_toolbar-content': `var(${toolbarTokens.contentColor}, ${color('onPrimaryContainer')})`,
    '--_toolbar-selected-container': `var(${toolbarTokens.selectedContainerColor}, ${color('surfaceContainer')})`,
    '--_toolbar-selected-content': `var(${toolbarTokens.selectedContentColor}, ${color('onSurface')})`,
    '--_toolbar-fab-container': `var(${toolbarTokens.fabContainerColor}, ${color('tertiaryContainer')})`,
    '--_toolbar-fab-content': `var(${toolbarTokens.fabContentColor}, ${color('onTertiaryContainer')})`,
  },
  [`&.${toolbarClasses.docked}.${toolbarClasses.fullWidth}` as const]: {
    inlineSize: '100%',
    containerType: 'inline-size',
  },
  [`&.${toolbarClasses.rounded}` as const]: {
    '--_toolbar-radius': `var(${toolbarTokens.dockedContainerShape}, var(--md-sys-shape-corner-large, 16px))`,
  },
  [`&.${toolbarClasses.dense}` as const]: { '--_toolbar-size': `var(${toolbarTokens.containerSize}, 48px)` },
  [`&.${toolbarClasses.floating}` as const]: {
    '--_toolbar-padding': `var(${toolbarTokens.floatingContainerPadding}, 8px)`,
    '--_toolbar-radius': `var(${toolbarTokens.floatingContainerShape}, var(--md-sys-shape-corner-full, 9999px))`,
    '--_toolbar-shadow': `var(${toolbarTokens.containerShadow}, ${elevationShadow(3)})`,
    'margin': 'var(--_toolbar-margin)',
    'maxInlineSize': 'calc(100% - var(--_toolbar-margin) * 2)',
    'maxBlockSize': 'calc(100dvh - var(--_toolbar-margin) * 2)',
  },
  [`&.${toolbarClasses.withFab}.${toolbarClasses.horizontal}` as const]: { minBlockSize: '80px' },
  [`&.${toolbarClasses.withFab}.${toolbarClasses.vertical}` as const]: { minInlineSize: '80px' },
  [`&.${toolbarClasses.floating}.${toolbarClasses.vertical}` as const]: {
    '--_toolbar-margin': `var(${toolbarTokens.verticalExternalMargin}, var(${toolbarTokens.externalMargin}, 24px))`,
    '&:not([hidden])': { display: 'flex' },
  },
  [`&.${toolbarClasses.elevation0}` as const]: { '--_toolbar-shadow': `var(${toolbarTokens.containerShadow}, none)` },
  [`&.${toolbarClasses.elevation1}` as const]: {
    '--_toolbar-shadow': `var(${toolbarTokens.containerShadow}, ${elevationShadow(1)})`,
  },
  [`&.${toolbarClasses.elevation2}` as const]: {
    '--_toolbar-shadow': `var(${toolbarTokens.containerShadow}, ${elevationShadow(2)})`,
  },
  [`&.${toolbarClasses.sticky}` as const]: { position: 'sticky', zIndex: 10 },
  [`&.${toolbarClasses.fixed}, &.${toolbarClasses.absolute}` as const]: {
    position: 'fixed',
    zIndex: 10,
    [`&.${toolbarClasses.absolute}` as const]: {
      position: 'absolute',
      maxBlockSize: 'calc(100% - var(--_toolbar-margin) * 2)',
    },
    [`&.${toolbarClasses.placementBottom}` as const]: { insetBlockEnd: 0, insetInline: 0, marginInline: 'auto' },
    [`&.${toolbarClasses.placementTop}` as const]: { insetBlockStart: 0, insetInline: 0, marginInline: 'auto' },
    [`&.${toolbarClasses.placementStart}` as const]: {
      insetInlineStart: 0,
      insetBlock: 0,
      marginBlock: 'auto',
      blockSize: 'max-content',
    },
    [`&.${toolbarClasses.placementEnd}` as const]: {
      insetInlineEnd: 0,
      insetBlock: 0,
      marginBlock: 'auto',
      blockSize: 'max-content',
    },
  },
  [`&.${toolbarClasses.sticky}.${toolbarClasses.placementBottom}` as const]: { insetBlockEnd: 0 },
  [`&.${toolbarClasses.sticky}.${toolbarClasses.placementTop}` as const]: { insetBlockStart: 0 },
  [`&.${toolbarClasses.docked}.${toolbarClasses.fixed}, &.${toolbarClasses.docked}.${toolbarClasses.absolute}` as const]:
    {
      maxInlineSize: '100%',
    },
  [`&.${toolbarClasses.floating}.${toolbarClasses.placementBottom}` as const]: {
    marginBlockEnd: 'max(var(--_toolbar-margin), env(safe-area-inset-bottom, 0px))',
  },
  [`&.${toolbarClasses.floating}.${toolbarClasses.placementTop}` as const]: {
    marginBlockStart: 'max(var(--_toolbar-margin), env(safe-area-inset-top, 0px))',
  },
  // FabButton's public tokens now work in every state. Context defaults keep the old narrower scopes.
  [`${adjacentFabSelector}:not(:disabled):not([aria-disabled="true"])` as const]: {
    '--_md3e-context-fab-container-color': 'var(--_toolbar-fab-container)',
    '--_md3e-context-fab-color': 'var(--_toolbar-fab-content)',
  },
  [`${adjacentFabSelector}.${fabButtonClasses.sizeRegular}` as const]: {
    '--_md3e-context-fab-container-size': '56px',
    '--_md3e-context-fab-container-shape': 'var(--md-sys-shape-corner-large, 16px)',
  },
  [`${adjacentFabSelector}:not(:disabled):not([aria-disabled="true"]):not(.${fabButtonClasses.lowered})` as const]: {
    '--_md3e-context-fab-elevation': elevationShadow(2),
    '--_md3e-context-fab-hover-elevation': elevationShadow(3),
  },
  [`&:has(> .${toolbarClasses.controls}[data-expanded="false"]) > .${toolbarClasses.controls} > .${toolbarClasses.fab} .${fabButtonClasses.root}.${fabButtonClasses.sizeRegular}` as const]:
    {
      '--_md3e-context-fab-container-size': '80px',
      '--_md3e-context-fab-container-shape': 'var(--md-sys-shape-corner-large-increased, 20px)',
    },
  '@media (forced-colors: active)': {
    '--_toolbar-container': 'Canvas',
    '--_toolbar-content': 'ButtonText',
    '--_toolbar-shadow': 'none',
    '--_toolbar-selected-container': 'Highlight',
    '--_toolbar-selected-content': 'HighlightText',
  },
} satisfies StyleObject;

export const toolbarRoot = css`
  ${rootStyles}
`;

const controlsStyles = {
  'display': 'flex',
  'alignItems': 'center',
  'inlineSize': '100%',
  'maxInlineSize': '100%',
  'minInlineSize': 0,
  'minBlockSize': 'inherit',
  'gap': `var(${toolbarTokens.floatingFabBetweenSpace}, 8px)`,
  'transition': `translate ${motion('spatial')}, opacity ${motion('effects')}, gap ${motion('spatial')}`,
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical} > .${toolbarClasses.controls})` as const]: {
    flexDirection: 'column',
  },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.fabPositionStart} > .${toolbarClasses.controls})` as const]: {
    flexDirection: 'row-reverse',
  },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical}.${toolbarClasses.fabPositionStart} > .${toolbarClasses.controls})` as const]:
    {
      flexDirection: 'column-reverse',
    },
  '&[data-expanded="false"]': { gap: 0 },
  '&[data-hidden="true"]': {
    opacity: 0,
    visibility: 'hidden',
    translate: '0 100%',
    transition: `translate ${motion('spatial')}, opacity ${motion('effects')}, visibility 0s linear ${motionDuration('effects')}`,
  },
  [`&:where(.${toolbarClasses.placementTop} > .${toolbarClasses.controls})[data-hidden="true"]` as const]: {
    translate: '0 -100%',
  },
  [`&:where(.${toolbarClasses.placementStart} > .${toolbarClasses.controls})[data-hidden="true"]` as const]: {
    translate: '-100% 0',
  },
  [`&:where(.${toolbarClasses.placementEnd} > .${toolbarClasses.controls})[data-hidden="true"]` as const]: {
    translate: '100% 0',
  },
  [`&:where(.${toolbarClasses.placementStart} > .${toolbarClasses.controls}):dir(rtl)[data-hidden="true"]` as const]: {
    translate: '100% 0',
  },
  [`&:where(.${toolbarClasses.placementEnd} > .${toolbarClasses.controls}):dir(rtl)[data-hidden="true"]` as const]: {
    translate: '-100% 0',
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &[data-hidden="true"]': { transition: 'none' } },
} satisfies StyleObject;

export const toolbarControls = css`
  ${controlsStyles}
`;

const surfaceStyles = {
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'inlineSize': 'max-content',
  'maxInlineSize': '100%',
  'minInlineSize': 0,
  'minBlockSize': 'var(--_toolbar-size)',
  'flex': '1 1 auto',
  'paddingInline': 'var(--_toolbar-padding)',
  'paddingBlock': 'max(0px, calc((var(--_toolbar-size) - 48px) / 2))',
  'gap': 'var(--_toolbar-gap)',
  'backgroundColor': 'var(--_toolbar-container)',
  'borderRadius': 'var(--_toolbar-radius)',
  'boxShadow': 'var(--_toolbar-shadow)',
  'interpolateSize': 'allow-keywords',
  'transition': `inline-size ${motion('spatial')}, block-size ${motion('spatial')}, padding ${motion('spatial')}, opacity ${motion('effects')}`,
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      inlineSize: '100%',
      flexWrap: 'wrap',
      rowGap: `var(${toolbarTokens.dockedItemSpacing}, var(${toolbarTokens.itemSpacing}, 8px))`,
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.floating} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      overflowX: 'auto',
      overscrollBehavior: 'contain',
      scrollbarWidth: 'thin',
      justifyContent: 'safe center',
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked}.${toolbarClasses.withPrimary} > .${toolbarClasses.controls} > *).${toolbarClasses.surface}` as const]:
    {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
    },
  [`&:where(.${toolbarClasses.controls}[data-expanded="false"] > .${toolbarClasses.surface})` as const]: { gap: 0 },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked}.${toolbarClasses.fixed}.${toolbarClasses.placementBottom} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      paddingBlockEnd: 'max(calc((var(--_toolbar-size) - 48px) / 2), env(safe-area-inset-bottom, 0px))',
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.alignStart} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      justifyContent: 'start',
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.alignEnd} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      justifyContent: 'end',
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.alignSpaceBetween} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      justifyContent: 'space-between',
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical} > .${toolbarClasses.controls} > .${toolbarClasses.surface})` as const]:
    {
      flexDirection: 'column',
      minInlineSize: 'var(--_toolbar-size)',
      minBlockSize: 0,
      paddingBlock: 'var(--_toolbar-padding)',
      paddingInline: 'var(--_toolbar-padding)',
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      scrollbarWidth: 'none',
    },
  [`&:where(.${toolbarClasses.withFab} > .${toolbarClasses.controls}[data-expanded="false"] > *).${toolbarClasses.surface}` as const]:
    {
      inlineSize: 0,
      minInlineSize: 0,
      minBlockSize: 0,
      padding: 0,
      flex: '0 0 auto',
      opacity: 0,
      overflow: 'clip',
      visibility: 'hidden',
      transition: `inline-size ${motion('spatial')}, block-size ${motion('spatial')}, padding ${motion('spatial')}, opacity ${motion('effects')}, visibility 0s linear ${motionDuration('effects')}`,
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical}.${toolbarClasses.withFab} > .${toolbarClasses.controls}[data-expanded="false"] > *).${toolbarClasses.surface}` as const]:
    {
      inlineSize: 'auto',
      blockSize: 0,
    },
  '@media (forced-colors: active)': { outline: '1px solid CanvasText' },
  '@media (prefers-reduced-motion: reduce)': {
    [`&, &.${toolbarClasses.surface}` as const]: { transition: 'none' },
  },
} satisfies StyleObject;

export const toolbarSurface = css`
  ${surfaceStyles}
`;

const regionStyles = {
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'gap': 'var(--_toolbar-gap)',
  'inlineSize': 'max-content',
  'maxInlineSize': '100%',
  'minInlineSize': 0,
  'interpolateSize': 'allow-keywords',
  'transition': `inline-size ${motion('spatial')}, block-size ${motion('spatial')}, opacity ${motion('effects')}`,
  [`&.${toolbarClasses.leading}` as const]: { marginInlineEnd: 'auto' },
  [`&.${toolbarClasses.trailing}` as const]: { marginInlineStart: 'auto' },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked}.${toolbarClasses.withPrimary} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > *).${toolbarClasses.leading}` as const]:
    {
      gridColumn: 1,
      justifyContent: 'start',
      margin: 0,
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked}.${toolbarClasses.withPrimary} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > *).${toolbarClasses.primaryAction}` as const]:
    {
      gridColumn: 2,
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked}.${toolbarClasses.withPrimary} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > *).${toolbarClasses.trailing}` as const]:
    {
      gridColumn: 3,
      justifyContent: 'end',
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.docked} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > ${regionSelector})` as const]:
    {
      flexWrap: 'wrap',
      columnGap: `var(${toolbarTokens.dockedItemSpacing}, var(${toolbarTokens.itemSpacing}, 8px))`,
      rowGap: `var(${toolbarTokens.dockedItemSpacing}, var(${toolbarTokens.itemSpacing}, 8px))`,
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > ${regionSelector})` as const]:
    { flexDirection: 'column', marginInline: 0 },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.floating} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > ${regionSelector})` as const]:
    {
      'justifyContent': 'safe center',
      'alignItems': 'safe center',
      // The surface owns scrolling. Shrinking a region lets its controls paint over the next region.
      'flexShrink': 0,
      'maxInlineSize': 'none',
      '& > *': { flexShrink: 0 },
      // Automatic overflow measures its existing host against the available surface width.
      [`&:has(> .${toolbarOverflowClasses.root})` as const]: { maxInlineSize: '100%' },
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical} > .${toolbarClasses.controls} > .${toolbarClasses.surface} > ${regionSelector}) > .${buttonClasses.root}` as const]:
    {
      marginBlock: 'max(0px, calc((48px - var(--_height, 40px)) / 2))',
    },
  [`&:where(.${toolbarClasses.controls}[data-expanded="false"] > .${toolbarClasses.surface} > *)${collapsibleRegionSelector}` as const]:
    {
      inlineSize: 0,
      minInlineSize: 0,
      opacity: 0,
      overflow: 'clip',
      visibility: 'hidden',
      margin: 0,
      transition: `inline-size ${motion('spatial')}, block-size ${motion('spatial')}, opacity ${motion('effects')}, visibility 0s linear ${motionDuration('effects')}`,
    },
  [`&:where(.${toolbarClasses.root}.${toolbarClasses.vertical} > .${toolbarClasses.controls}[data-expanded="false"] > .${toolbarClasses.surface} > *)${collapsibleRegionSelector}` as const]:
    {
      inlineSize: 'auto',
      blockSize: 0,
    },
  ...responsive,
  '@media (prefers-reduced-motion: reduce)': {
    [`&, &${collapsibleRegionSelector}` as const]: { transition: 'none' },
  },
} satisfies StyleObject;

export const toolbarRegion = css`
  ${regionStyles}
`;

const fabStyles = {
  [`&:where(.${toolbarClasses.horizontal} > .${toolbarClasses.controls} > .${toolbarClasses.fab}):has(.${fabButtonClasses.sizeRegular})` as const]:
    { blockSize: '80px' },
  [`&:where(.${toolbarClasses.vertical} > .${toolbarClasses.controls} > .${toolbarClasses.fab}):has(.${fabButtonClasses.sizeRegular})` as const]:
    { inlineSize: '80px' },
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
} satisfies StyleObject;

export const toolbarFab = css`
  ${fabStyles}
`;
