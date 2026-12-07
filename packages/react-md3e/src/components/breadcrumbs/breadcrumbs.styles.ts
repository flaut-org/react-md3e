import { css } from '@linaria/core';
import { color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonClasses } from '../button/button.classes';
import { breadcrumbsClasses } from './breadcrumbs.classes';
import { breadcrumbsTokens } from './breadcrumbs.tokens';

const type = typography('labelLarge');
const styles = {
  'minInlineSize': 0,
  'maxInlineSize': '100%',
  'color': `var(${breadcrumbsTokens.color}, ${color('onSurfaceVariant')})`,
  'fontFamily': `var(${breadcrumbsTokens.fontFamily}, ${type.fontFamily})`,
  'fontSize': `var(${breadcrumbsTokens.fontSize}, ${type.fontSize})`,
  'lineHeight': `var(${breadcrumbsTokens.lineHeight}, ${type.lineHeight})`,
  'fontWeight': `var(${breadcrumbsTokens.fontWeight}, ${type.fontWeight})`,
  'letterSpacing': `var(${breadcrumbsTokens.letterSpacing}, ${type.letterSpacing})`,
  [`& .${breadcrumbsClasses.list}` as const]: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: `var(${breadcrumbsTokens.gap}, 8px)`,
    rowGap: `var(${breadcrumbsTokens.rowGap}, 4px)`,
    boxSizing: 'border-box',
    minInlineSize: 0,
    maxInlineSize: '100%',
    margin: 0,
    padding: '6px',
    listStyle: 'none',
  },
  [`& .${breadcrumbsClasses.item}` as const]: {
    display: 'flex',
    alignItems: 'center',
    columnGap: `var(${breadcrumbsTokens.gap}, 8px)`,
    minInlineSize: 0,
    maxInlineSize: '100%',
    minBlockSize: '48px',
    overflowWrap: 'anywhere',
  },
  [`& .${breadcrumbsClasses.lastItem}` as const]: {
    color: `var(${breadcrumbsTokens.currentColor}, var(${breadcrumbsTokens.color}, ${color('onSurface')}))`,
  },
  // Button owns its resolved size, skin and interaction. Only adapt its layout for breadcrumb wrapping.
  [`& .${breadcrumbsClasses.item} > .${buttonClasses.root}` as const]: {
    maxInlineSize: '100%',
    minBlockSize: 'var(--_height)',
    blockSize: 'auto',
    whiteSpace: 'inherit',
  },
  [`& .${breadcrumbsClasses.item} > .${buttonClasses.root} .${buttonClasses.label}` as const]: {
    minInlineSize: 0,
    whiteSpace: 'inherit',
  },
  [`& .${breadcrumbsClasses.separator}` as const]: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: `var(${breadcrumbsTokens.separatorColor}, var(${breadcrumbsTokens.color}, ${color('onSurfaceVariant')}))`,
    userSelect: 'none',
    pointerEvents: 'none',
  },
  [`& .${breadcrumbsClasses.defaultSeparator}` as const]: {
    'inlineSize': `var(${breadcrumbsTokens.separatorSize}, 18px)`,
    'blockSize': `var(${breadcrumbsTokens.separatorSize}, 18px)`,
    '&::before': {
      content: '"›"',
      fontSize: `var(${breadcrumbsTokens.separatorSize}, 18px)`,
      lineHeight: 1,
      unicodeBidi: 'isolate',
    },
  },
  [`&.${breadcrumbsClasses.noWrap} .${breadcrumbsClasses.list}` as const]: {
    flexWrap: 'nowrap',
    overflowX: 'auto',
    scrollPaddingInline: '50%',
    overscrollBehaviorInline: 'contain',
  },
  [`&.${breadcrumbsClasses.noWrap} .${breadcrumbsClasses.item}` as const]: {
    flexShrink: 0,
    maxInlineSize: 'none',
    whiteSpace: 'nowrap',
  },
  '@media (forced-colors: active)': {
    color: 'CanvasText',
    [`& .${breadcrumbsClasses.lastItem}, & .${breadcrumbsClasses.separator}` as const]: { color: 'CanvasText' },
  },
} satisfies StyleObject;

export const breadcrumbsRoot = css`
  ${styles}
`;
