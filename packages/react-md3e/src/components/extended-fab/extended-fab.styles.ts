import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { extendedFabClasses } from './extended-fab.classes';
import { extendedFabTokens } from './extended-fab.tokens';

const styles = {
  [`&.${extendedFabClasses.root}` as const]: {
    'minInlineSize': componentValue([extendedFabTokens.minWidth], 'var(--_height)'),
    'paddingInline': componentValue([extendedFabTokens.paddingInline], 'var(--_padding)'),
    'gap': componentValue([extendedFabTokens.contentGap], 'var(--_gap)'),
    'justifyContent': 'center',
    [`&:has(> .${extendedFabClasses.icon})` as const]: { justifyContent: 'flex-start' },
    [`& > .${extendedFabClasses.icon}` as const]: {
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 'var(--_icon)',
      lineHeight: 1,
    },
    [`& .${extendedFabClasses.label}` as const]: {
      display: 'block',
      whiteSpace: 'nowrap',
      fontFamily: componentValue([extendedFabTokens.labelFontFamily], 'inherit'),
      fontSize: componentValue([extendedFabTokens.labelFontSize], 'inherit'),
      lineHeight: componentValue([extendedFabTokens.labelLineHeight], 'inherit'),
      fontWeight: componentValue([extendedFabTokens.labelFontWeight], 'inherit'),
      letterSpacing: componentValue([extendedFabTokens.labelLetterSpacing], 'inherit'),
      opacity: 1,
      transition: `opacity ${motion('effects')}`,
    },
    [`&.${extendedFabClasses.collapsed}` as const]: {
      inlineSize: 'var(--_height)',
      paddingInline: componentValue(
        [extendedFabTokens.collapsedPaddingInline, extendedFabTokens.paddingInline],
        'calc((var(--_height) - var(--_icon)) / 2)',
      ),
      gap: componentValue([extendedFabTokens.collapsedContentGap, extendedFabTokens.contentGap], '0px'),
      [`& .${extendedFabClasses.label}` as const]: { opacity: 0 },
    },
    '@media (prefers-reduced-motion: reduce)': {
      [`& .${extendedFabClasses.label}` as const]: { transition: 'none' },
    },
  },
} satisfies StyleObject;

export const extendedFab = css`
  ${styles}
`;
