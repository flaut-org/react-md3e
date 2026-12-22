import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { motion, color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { searchClasses } from '../search/search.classes';
import { appBarClasses } from './app-bar.classes';
import { appBarTokens } from './app-bar.tokens';

const titleTokens = {
  fontFamily: appBarTokens.titleFontFamily,
  fontSize: appBarTokens.titleFontSize,
  lineHeight: appBarTokens.titleLineHeight,
  fontWeight: appBarTokens.titleFontWeight,
  letterSpacing: appBarTokens.titleLetterSpacing,
} as const;
const subtitleTokens = {
  fontFamily: appBarTokens.subtitleFontFamily,
  fontSize: appBarTokens.subtitleFontSize,
  lineHeight: appBarTokens.subtitleLineHeight,
  fontWeight: appBarTokens.subtitleFontWeight,
  letterSpacing: appBarTokens.subtitleLetterSpacing,
} as const;

function appBarTypography(part: 'title' | 'subtitle', role: Parameters<typeof typography>[0]) {
  const type = typography(role);
  const tokens = part === 'title' ? titleTokens : subtitleTokens;

  return {
    fontFamily: `var(${tokens.fontFamily}, ${type.fontFamily})`,
    fontSize: `var(${tokens.fontSize}, ${type.fontSize})`,
    lineHeight: `var(${tokens.lineHeight}, ${type.lineHeight})`,
    fontWeight: `var(${tokens.fontWeight}, ${type.fontWeight})`,
    letterSpacing: `var(${tokens.letterSpacing}, ${type.letterSpacing})`,
  } satisfies StyleObject;
}

const compactTitle = appBarTypography('title', 'titleLarge');
const compactSubtitle = appBarTypography('subtitle', 'labelMedium');
const collapse = 'var(--_app-bar-collapse, 0)';
const labelSelector = `& > .${appBarClasses.content} > .${appBarClasses.label}` as const;
const contentSelector = `& > .${appBarClasses.content}` as const;
const rowSelector = `& > .${appBarClasses.content} > .${appBarClasses.row}` as const;
const titleSelector = `& .${appBarClasses.title}` as const;
const subtitleSelector = `& .${appBarClasses.subtitle}` as const;
const typeSelector = `& .${appBarClasses.title}, & .${appBarClasses.subtitle}` as const;
const labelTransition = `inset-inline-start ${motion('spatial', 'default')}, inset-inline-end ${motion('spatial', 'default')}, bottom ${motion('spatial', 'default')}, transform ${motion('spatial', 'default')}`;
const typeTransition = `font-size ${motion('spatial', 'default')}, line-height ${motion('spatial', 'default')}, letter-spacing ${motion('spatial', 'default')}, font-weight ${motion('spatial', 'default')}`;
const surfaceProgress = 'var(--md3e-app-bar-surface-progress)';
const surfaceColor = `var(${appBarTokens.containerColor}, ${color('surface')})`;
const scrolledSurfaceColor = `var(${appBarTokens.scrolledContainerColor}, var(${appBarTokens.containerColor}, ${color('surfaceContainer')}))`;
const surfaceFill = `color-mix(in srgb, ${surfaceColor}, ${scrolledSurfaceColor} calc(${surfaceProgress} * 100%))`;
const surfaceTransition = `--md3e-app-bar-surface-progress ${motion('effects')}, box-shadow ${motion('effects')}`;
const navigationColor = `var(${appBarTokens.navigationIconColor}, ${color('onSurface')})`;
const searchNavigationColor = `var(${appBarTokens.searchNavigationIconColor}, var(${appBarTokens.navigationIconColor}, ${color('onSurfaceVariant')}))`;
const actionsColor = `var(${appBarTokens.actionsColor}, ${color('onSurfaceVariant')})`;
const subtitleColor = `var(${appBarTokens.subtitleColor}, ${color('onSurfaceVariant')})`;
const expandedLabelInset = `var(${appBarTokens.expandedLabelPaddingInline}, 16px)`;
const positionedStyles = {
  [`&.${appBarClasses.positionStatic}` as const]: { position: 'static' },
  [`&.${appBarClasses.positionRelative}` as const]: { position: 'relative' },
  [`&.${appBarClasses.positionSticky}` as const]: {
    position: 'sticky',
    insetBlockStart: 0,
    zIndex: `var(${appBarTokens.zIndex}, 1100)`,
  },
  [`&.${appBarClasses.positionFixed}` as const]: {
    position: 'fixed',
    insetBlockStart: 0,
    insetInline: 0,
    zIndex: `var(${appBarTokens.zIndex}, 1100)`,
  },
  [`&.${appBarClasses.positionAbsolute}` as const]: {
    position: 'absolute',
    insetBlockStart: 0,
    insetInline: 0,
    zIndex: `var(${appBarTokens.zIndex}, 1100)`,
  },
} satisfies StyleObject;

function collapsingType(compact: ReturnType<typeof appBarTypography>) {
  return {
    fontSize: `calc((1 - ${collapse}) * var(--_app-bar-type-size) + ${collapse} * ${compact.fontSize})`,
    lineHeight: `calc((1 - ${collapse}) * var(--_app-bar-type-height) + ${collapse} * ${compact.lineHeight})`,
    letterSpacing: `calc((1 - ${collapse}) * var(--_app-bar-type-tracking) + ${collapse} * ${compact.letterSpacing})`,
    fontWeight: `calc((1 - ${collapse}) * var(--_app-bar-type-weight) + ${collapse} * ${compact.fontWeight})`,
  } satisfies StyleObject;
}

function expandedType(
  part: 'title' | 'subtitle',
  role: 'headlineMedium' | 'displaySmall' | 'labelLarge' | 'titleMedium',
) {
  const type = appBarTypography(part, role);

  return {
    ...type,
    '--_app-bar-type-size': type.fontSize,
    '--_app-bar-type-height': type.lineHeight,
    '--_app-bar-type-tracking': type.letterSpacing,
    '--_app-bar-type-weight': type.fontWeight,
    'margin': 0,
  } satisfies StyleObject;
}

const rootStyles = {
  ...nativeHidden,
  ...positionedStyles,
  '@property --md3e-app-bar-surface-progress': { syntax: '"<number>"', inherits: 'false', initialValue: 0 },
  '--md3e-app-bar-surface-progress': '0',
  '--_app-bar-height': `var(${appBarTokens.containerHeight}, 64px)`,
  'display': 'flex',
  'flexDirection': 'column',
  'boxSizing': 'border-box',
  'inlineSize': '100%',
  'minInlineSize': 0,
  'minBlockSize': 'var(--_app-bar-height)',
  'borderRadius': `var(${appBarTokens.containerShape}, 0)`,
  // Only the scroll blend animates; scheme-dependent colors update with the surrounding theme.
  'backgroundColor': surfaceFill,
  'color': `var(${appBarTokens.contentColor}, ${color('onSurface')})`,
  'transition': surfaceTransition,
  "&[data-scrolled='true']": {
    '--md3e-app-bar-surface-progress': '1',
    'boxShadow': `var(${appBarTokens.scrolledElevation}, 0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 2px 6px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  },
  [`&.${appBarClasses.mediumFlexible}` as const]: {
    '--_app-bar-height': `var(${appBarTokens.mediumContainerHeight}, var(${appBarTokens.containerHeight}, 112px))`,
  },
  [`&.${appBarClasses.largeFlexible}` as const]: {
    '--_app-bar-height': `var(${appBarTokens.largeContainerHeight}, var(${appBarTokens.containerHeight}, 120px))`,
  },
  [`&.${appBarClasses.mediumFlexible}.${appBarClasses.hasSubtitle}` as const]: {
    '--_app-bar-height': `var(${appBarTokens.mediumWithSubtitleContainerHeight}, var(${appBarTokens.mediumContainerHeight}, var(${appBarTokens.containerHeight}, 136px)))`,
  },
  [`&.${appBarClasses.largeFlexible}.${appBarClasses.hasSubtitle}` as const]: {
    '--_app-bar-height': `var(${appBarTokens.largeWithSubtitleContainerHeight}, var(${appBarTokens.largeContainerHeight}, var(${appBarTokens.containerHeight}, 152px)))`,
  },
  [`&.${appBarClasses.searchVariant}` as const]: {
    [rowSelector]: { columnGap: 8 },
    [`& .${appBarClasses.navigationIcon}` as const]: {
      '--_md3e-context-icon-button-standard-color': searchNavigationColor,
      'minInlineSize': 0,
      'color': searchNavigationColor,
    },
  },
  [`&.${appBarClasses.searchVariant}[data-scrolled='true']` as const]: {
    boxShadow: 'none',
    [`& .${appBarClasses.search}` as const]: {
      '--_search-bar-container-color': `var(${appBarTokens.scrolledSearchContainerColor}, var(${appBarTokens.searchContainerColor}, ${color('surfaceContainerHighest')}))`,
    },
  },
  [`&:is(.${appBarClasses.mediumFlexible}, .${appBarClasses.largeFlexible}) > .${appBarClasses.content} > .${appBarClasses.label}` as const]:
    {
      flexGrow: 1,
      justifyContent: 'flex-end',
      paddingInline: expandedLabelInset,
      paddingBlockEnd: `var(${appBarTokens.expandedLabelPaddingBlockEnd}, 12px)`,
    },
  [`&.${appBarClasses.mediumFlexible}.${appBarClasses.hasSubtitle} > .${appBarClasses.content} > .${appBarClasses.label}` as const]:
    {
      paddingBlockEnd: `var(${appBarTokens.mediumWithSubtitleLabelPaddingBlockEnd}, var(${appBarTokens.expandedLabelPaddingBlockEnd}, 16px))`,
    },
  [`&.${appBarClasses.largeFlexible}.${appBarClasses.hasSubtitle} > .${appBarClasses.content} > .${appBarClasses.label}` as const]:
    {
      paddingBlockEnd: `var(${appBarTokens.largeWithSubtitleLabelPaddingBlockEnd}, var(${appBarTokens.expandedLabelPaddingBlockEnd}, 20px))`,
    },
  [`&.${appBarClasses.titleAlignCenter} .${appBarClasses.label}` as const]: { textAlign: 'center' },
  [`&.${appBarClasses.titleAlignCenter}.${appBarClasses.small} > .${appBarClasses.content} > .${appBarClasses.row}` as const]:
    { gridTemplateColumns: 'minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr)' },
  [`&:not(.${appBarClasses.scrollNone})` as const]: {
    position: 'relative',
    insetBlockStart: 'auto',
    insetInline: 'auto',
    zIndex: 'auto',
    pointerEvents: 'auto',
  },
  "&[data-scroll-ready='true']:not([data-scroll-measuring='expanded'])": {
    blockSize: `calc(var(--_app-bar-expanded-height) - (var(--_app-bar-expanded-height) - var(--_app-bar-compact-height)) * ${collapse})`,
    minBlockSize: 'var(--_app-bar-compact-height)',
    transform: 'translateY(calc(-1 * var(--_app-bar-hidden-offset, 0px)))',
    [contentSelector]: { minBlockSize: 0, blockSize: '100%' },
    [rowSelector]: {
      minBlockSize: `calc((1 - ${collapse}) * var(--_app-bar-row-height) + ${collapse} * (var(--_app-bar-compact-height) - var(--_app-bar-border-height)))`,
    },
    [`&:is(.${appBarClasses.mediumFlexible}, .${appBarClasses.largeFlexible}):not(.${appBarClasses.scrollPinned})` as const]:
      {
        [labelSelector]: {
          position: 'absolute',
          insetInlineStart: `calc((1 - ${collapse}) * ${expandedLabelInset} + ${collapse} * var(--_app-bar-label-start))`,
          insetInlineEnd: `calc((1 - ${collapse}) * ${expandedLabelInset} + ${collapse} * var(--_app-bar-label-end))`,
          insetBlockEnd: `calc((1 - ${collapse}) * var(--_app-bar-label-padding) + ${collapse} * var(--_app-bar-compact-height) / 2)`,
          transform: `translateY(calc(${collapse} * 50%))`,
          padding: 0,
        },
        [titleSelector]: collapsingType(compactTitle),
        [subtitleSelector]: collapsingType(compactSubtitle),
      },
  },
  [`&[data-collapsed='true'] .${appBarClasses.title}` as const]: { fontFamily: compactTitle.fontFamily },
  [`&[data-collapsed='true'] .${appBarClasses.subtitle}` as const]: { fontFamily: compactSubtitle.fontFamily },
  "&[data-settling='true']": {
    transition: `block-size ${motion('spatial', 'default')}, transform ${motion('spatial', 'default')}, ${surfaceTransition}`,
    [labelSelector]: { transition: labelTransition },
    [rowSelector]: { transition: `min-block-size ${motion('spatial', 'default')}` },
    [typeSelector]: { transition: typeTransition },
  },
  '&[data-scroll-measuring]': {
    transition: 'none',
    [labelSelector]: { transition: 'none' },
    [rowSelector]: { transition: 'none' },
    [typeSelector]: { transition: 'none' },
  },
  '@media (prefers-reduced-motion: reduce)': {
    'transition': 'none',
    "&[data-scroll-ready='true']": {
      transition: 'none',
      [labelSelector]: { transition: 'none' },
      [rowSelector]: { transition: 'none' },
      [typeSelector]: { transition: 'none' },
    },
  },
  '@media (forced-colors: active)': { borderBlockEnd: '1px solid CanvasText' },
} satisfies StyleObject;

export const appBarRoot = css`
  ${rootStyles}
`;

const contentStyles = {
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  minBlockSize: 'inherit',
} satisfies StyleObject;

export const appBarContent = css`
  ${contentStyles}
`;

const scrollFrameStyles = {
  ...positionedStyles,
  inlineSize: '100%',
  minInlineSize: 0,
  blockSize: 'var(--_app-bar-expanded-height, auto)',
  pointerEvents: 'none',
  overflowAnchor: 'none',
  [`&.${appBarClasses.scrollNone}` as const]: { display: 'contents', pointerEvents: 'auto' },
} satisfies StyleObject;

export const appBarScrollFrame = css`
  ${scrollFrameStyles}
`;

const rowStyles = {
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr) auto',
  alignItems: 'center',
  minBlockSize: `var(${appBarTokens.containerHeight}, 64px)`,
  flexShrink: 0,
  paddingInline: 4,
  boxSizing: 'border-box',
} satisfies StyleObject;

export const appBarRow = css`
  ${rowStyles}
`;

const navigationStyles = {
  '--_md3e-context-icon-button-standard-color': navigationColor,
  'display': 'flex',
  'alignItems': 'center',
  'minInlineSize': 8,
  'justifySelf': 'start',
  'color': navigationColor,
} satisfies StyleObject;

export const appBarNavigation = css`
  ${navigationStyles}
`;

const actionsStyles = {
  '--_md3e-context-icon-button-standard-color': actionsColor,
  'display': 'flex',
  'alignItems': 'center',
  'justifySelf': 'end',
  'color': actionsColor,
} satisfies StyleObject;

export const appBarActions = css`
  ${actionsStyles}
`;

const labelStyles = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minInlineSize: 0,
  boxSizing: 'border-box',
  paddingInline: 4,
  overflowWrap: 'anywhere',
} satisfies StyleObject;

export const appBarLabel = css`
  ${labelStyles}
`;

// Scope adaptations to the persistent input; the portaled SearchView keeps Search's presentation.
const searchStyles = {
  'display': 'flex',
  'minInlineSize': 0,
  '--_search-bar-container-color': `var(${appBarTokens.searchContainerColor}, ${color('surfaceContainer')})`,
  '--_search-bar-leading-color': `var(${appBarTokens.searchLeadingIconColor}, ${color('onSurfaceVariant')})`,
  [`& > .${searchClasses.root}` as const]: { inlineSize: '100%', maxInlineSize: 'none' },
  [`& > .${searchClasses.root} > .${searchClasses.anchor}` as const]: { marginInline: 0 },
  [`& > .${searchClasses.root} > .${searchClasses.anchor} > .${searchClasses.bar}` as const]: { maxInlineSize: 'none' },
  [`&.${appBarClasses.titleAlignCenter} .${searchClasses.input}` as const]: { textAlign: 'center' },
} satisfies StyleObject;

export const appBarSearch = css`
  ${searchStyles}
`;

const smallTitleStyles = {
  ...compactTitle,
  color: `var(${appBarTokens.titleColor}, inherit)`,
  margin: 0,
} satisfies StyleObject;
const mediumTitleStyles = {
  ...expandedType('title', 'headlineMedium'),
  color: `var(${appBarTokens.titleColor}, inherit)`,
} satisfies StyleObject;
const largeTitleStyles = {
  ...expandedType('title', 'displaySmall'),
  color: `var(${appBarTokens.titleColor}, inherit)`,
} satisfies StyleObject;
const smallSubtitleStyles = {
  ...compactSubtitle,
  color: subtitleColor,
  margin: 0,
} satisfies StyleObject;
const mediumSubtitleStyles = {
  ...expandedType('subtitle', 'labelLarge'),
  color: subtitleColor,
  margin: 0,
} satisfies StyleObject;
const largeSubtitleStyles = {
  ...expandedType('subtitle', 'titleMedium'),
  color: subtitleColor,
  margin: 0,
} satisfies StyleObject;

export const appBarSmallTitle = css`
  ${smallTitleStyles}
`;
export const appBarMediumTitle = css`
  ${mediumTitleStyles}
`;
export const appBarLargeTitle = css`
  ${largeTitleStyles}
`;
export const appBarSmallSubtitle = css`
  ${smallSubtitleStyles}
`;
export const appBarMediumSubtitle = css`
  ${mediumSubtitleStyles}
`;
export const appBarLargeSubtitle = css`
  ${largeSubtitleStyles}
`;
