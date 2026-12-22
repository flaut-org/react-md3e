import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import { motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonClasses } from '../button/button.classes';
import { buttonTokens } from '../button/button.tokens';
import { buttonGroupClasses } from './button-group.classes';
import { buttonGroupTokens } from './button-group.tokens';

const roundCorner = 'calc(var(--_height) / 2)';

const styles = {
  ...nativeHidden,
  'display': 'inline-flex',
  'maxInlineSize': componentValue([buttonGroupTokens.maxInlineSize], '100%'),
  'gap': componentValue([buttonGroupTokens.connectedGap, buttonGroupTokens.gap], '2px'),
  'alignItems': 'stretch',
  'isolation': 'isolate',
  [`&.${buttonGroupClasses.fullWidth}` as const]: { display: 'flex', inlineSize: '100%' },
  [`& > .${buttonClasses.root}` as const]: {
    flex: `${componentValue([buttonGroupTokens.buttonFlexGrow], '1')} 1 0`,
    blockSize: 'auto',
    minInlineSize: componentValue([buttonTokens.minWidth, buttonGroupTokens.buttonMinInlineSize], '48px'),
    transition: `border-radius ${motion('spatial')}, flex-grow ${motion('spatial')}`,
  },
  [`&.${buttonGroupClasses.connected} > .${buttonClasses.root}` as const]: {
    '--_button-group-inner-corner': componentValue(
      [buttonTokens.containerShape, buttonGroupTokens.connectedCornerSize],
      'var(--md-sys-shape-corner-small, 8px)',
    ),
    '--_button-group-outer-corner': componentValue(
      [buttonTokens.containerShape, buttonGroupTokens.connectedOuterCornerSize, buttonGroupTokens.connectedCornerSize],
      roundCorner,
    ),
    '--_button-group-selected-corner': componentValue(
      [
        buttonTokens.containerShape,
        buttonGroupTokens.connectedSelectedCornerSize,
        buttonGroupTokens.connectedCornerSize,
      ],
      roundCorner,
    ),
    'borderRadius': 'var(--_button-group-inner-corner)',
  },
  [`&.${buttonGroupClasses.connected} > .${buttonClasses.root}:active:not(:disabled)` as const]: {
    '--_button-group-inner-corner': componentValue(
      [buttonTokens.pressedShape, buttonTokens.containerShape, buttonGroupTokens.connectedCornerSize],
      'var(--md-sys-shape-corner-small, 8px)',
    ),
    '--_button-group-outer-corner': componentValue(
      [
        buttonTokens.pressedShape,
        buttonTokens.containerShape,
        buttonGroupTokens.connectedOuterCornerSize,
        buttonGroupTokens.connectedCornerSize,
      ],
      roundCorner,
    ),
    '--_button-group-selected-corner': componentValue(
      [
        buttonTokens.pressedShape,
        buttonTokens.containerShape,
        buttonGroupTokens.connectedSelectedCornerSize,
        buttonGroupTokens.connectedCornerSize,
      ],
      roundCorner,
    ),
  },
  [`&.${buttonGroupClasses.connected}:where(.${buttonGroupClasses.horizontal}) > .${buttonClasses.root}:first-child` as const]:
    {
      borderStartStartRadius: 'var(--_button-group-outer-corner)',
      borderEndStartRadius: 'var(--_button-group-outer-corner)',
    },
  [`&.${buttonGroupClasses.connected}:where(.${buttonGroupClasses.horizontal}) > .${buttonClasses.root}:last-child` as const]:
    {
      borderStartEndRadius: 'var(--_button-group-outer-corner)',
      borderEndEndRadius: 'var(--_button-group-outer-corner)',
    },
  [`&.${buttonGroupClasses.vertical}` as const]: { flexDirection: 'column' },
  [`&.${buttonGroupClasses.vertical} > .${buttonClasses.root}` as const]: { flexBasis: 'auto' },
  [`&.${buttonGroupClasses.connected}:where(.${buttonGroupClasses.vertical}) > .${buttonClasses.root}:first-child` as const]:
    {
      borderStartStartRadius: 'var(--_button-group-outer-corner)',
      borderStartEndRadius: 'var(--_button-group-outer-corner)',
    },
  [`&.${buttonGroupClasses.connected}:where(.${buttonGroupClasses.vertical}) > .${buttonClasses.root}:last-child` as const]:
    {
      borderEndStartRadius: 'var(--_button-group-outer-corner)',
      borderEndEndRadius: 'var(--_button-group-outer-corner)',
    },
  [`&.${buttonGroupClasses.connected} > .${buttonClasses.root}[aria-pressed='true']` as const]: {
    borderRadius: 'var(--_button-group-selected-corner)',
  },
  [`&.${buttonGroupClasses.standard}` as const]: {
    gap: componentValue([buttonGroupTokens.standardGap, buttonGroupTokens.gap], '12px'),
  },
  [`&.${buttonGroupClasses.standard}:has(> .${buttonClasses.root}:active:not(:disabled)) > .${buttonClasses.root}:active:not(:disabled)` as const]:
    { flexGrow: componentValue([buttonGroupTokens.activeButtonFlexGrow, buttonGroupTokens.buttonFlexGrow], '1.3') },
  [`&.${buttonGroupClasses.standard} > .${buttonClasses.root}:has(+ .${buttonClasses.root}:active:not(:disabled)), &.${buttonGroupClasses.standard} > .${buttonClasses.root}:active:not(:disabled) + .${buttonClasses.root}` as const]:
    { flexGrow: componentValue([buttonGroupTokens.adjacentButtonFlexGrow, buttonGroupTokens.buttonFlexGrow], '0.7') },
  '@media (prefers-reduced-motion: reduce)': { [`& > .${buttonClasses.root}` as const]: { transition: 'none' } },
} satisfies StyleObject;

export const buttonGroupRoot = css`
  ${styles}
`;
