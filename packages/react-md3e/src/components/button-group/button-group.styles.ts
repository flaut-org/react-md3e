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

// Separate contributions reverse together even when a neighbor becomes the next pressed button.
const self = '--md3e-group-self-growth';
const previous = '--md3e-group-previous-growth';
const next = '--md3e-group-next-growth';
const growth = { syntax: '"<number>"', inherits: 'false', initialValue: '0' } as const;
const rest = componentValue([buttonGroupTokens.buttonFlexGrow], '1');
const active = componentValue([buttonGroupTokens.activeButtonFlexGrow, buttonGroupTokens.buttonFlexGrow], '1.3');
const adjacent = componentValue(
  [buttonGroupTokens.adjacentButtonFlexGrow, buttonGroupTokens.buttonFlexGrow],
  'var(--_neighbor-grow)',
);
const press = `.${buttonClasses.root}:is(:active,[data-key-held]):not(:disabled)` as const;
const sizeDefaults = Object.fromEntries(
  (
    [
      [buttonClasses.sizeExtraSmall, 18, 'extra-small', 4],
      [buttonClasses.sizeSmall, 12, 'small', 8],
      [buttonClasses.sizeMedium, 8, 'small', 8],
      [buttonClasses.sizeLarge, 8, 'large', 16],
      [buttonClasses.sizeExtraLarge, 8, 'large-increased', 20],
    ] as const
  ).map(([size, gap, corner, radius]) => [
    `&:has(> .${size})`,
    { '--_group-gap': `${gap}px`, '--_group-corner': `var(--md-sys-shape-corner-${corner}, ${radius}px)` },
  ]),
) as Record<`&${string}`, StyleObject>;
const styles = {
  ...nativeHidden,
  [`@property ${self}` as const]: growth,
  [`@property ${previous}` as const]: growth,
  [`@property ${next}` as const]: growth,
  ...sizeDefaults,
  'display': 'inline-flex',
  'maxInlineSize': componentValue([buttonGroupTokens.maxInlineSize], '100%'),
  'gap': componentValue([buttonGroupTokens.connectedGap, buttonGroupTokens.gap], '2px'),
  'alignItems': 'stretch',
  'isolation': 'isolate',
  [`&.${buttonGroupClasses.fullWidth}` as const]: { display: 'flex', inlineSize: '100%' },
  [`& > .${buttonClasses.root}` as const]: {
    flex: `${rest} 1 0`,
    blockSize: 'auto',
    minInlineSize: componentValue([buttonTokens.minWidth, buttonGroupTokens.buttonMinInlineSize], '48px'),
    transition: `border-radius ${motion('spatial')}`,
  },
  [`&.${buttonGroupClasses.connected} > .${buttonClasses.root}` as const]: {
    '--_group-end': roundCorner,
    [`&.${buttonClasses.square}` as const]: { '--_group-end': 'var(--_group-corner)' },
    '--_button-group-inner-corner': componentValue(
      [buttonTokens.containerShape, buttonGroupTokens.connectedCornerSize],
      'var(--_group-corner)',
    ),
    '--_button-group-outer-corner': componentValue(
      [buttonTokens.containerShape, buttonGroupTokens.connectedOuterCornerSize, buttonGroupTokens.connectedCornerSize],
      'var(--_group-end)',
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
  [`&.${buttonGroupClasses.connected} > ${press}` as const]: {
    'borderRadius': 'var(--_button-group-inner-corner)',
    '--_button-group-inner-corner': componentValue(
      [buttonTokens.pressedShape, buttonTokens.containerShape, buttonGroupTokens.connectedCornerSize],
      'var(--md-sys-shape-corner-extra-small, 4px)',
    ),
    '--_button-group-outer-corner': componentValue(
      [
        buttonTokens.pressedShape,
        buttonTokens.containerShape,
        buttonGroupTokens.connectedOuterCornerSize,
        buttonGroupTokens.connectedCornerSize,
      ],
      'var(--_group-end)',
    ),
  },
  [`&.${buttonGroupClasses.connected}.${buttonGroupClasses.horizontal} > .${buttonClasses.root}:first-child` as const]:
    {
      borderStartStartRadius: 'var(--_button-group-outer-corner)',
      borderEndStartRadius: 'var(--_button-group-outer-corner)',
    },
  [`&.${buttonGroupClasses.connected}.${buttonGroupClasses.horizontal} > .${buttonClasses.root}:last-child` as const]: {
    borderStartEndRadius: 'var(--_button-group-outer-corner)',
    borderEndEndRadius: 'var(--_button-group-outer-corner)',
  },
  [`&.${buttonGroupClasses.vertical}` as const]: { flexDirection: 'column' },
  [`&.${buttonGroupClasses.vertical} > .${buttonClasses.root}` as const]: { flexBasis: 'auto' },
  [`&.${buttonGroupClasses.connected}.${buttonGroupClasses.vertical} > .${buttonClasses.root}:first-child` as const]: {
    borderStartStartRadius: 'var(--_button-group-outer-corner)',
    borderStartEndRadius: 'var(--_button-group-outer-corner)',
  },
  [`&.${buttonGroupClasses.connected}.${buttonGroupClasses.vertical} > .${buttonClasses.root}:last-child` as const]: {
    borderEndStartRadius: 'var(--_button-group-outer-corner)',
    borderEndEndRadius: 'var(--_button-group-outer-corner)',
  },
  [`&.${buttonGroupClasses.connected} > .${buttonClasses.root}[aria-pressed='true']:not(:active,[data-key-held])` as const]:
    {
      borderRadius: 'var(--_button-group-selected-corner)',
    },
  [`&.${buttonGroupClasses.standard}` as const]: {
    '--_neighbor-grow': '0.7',
    [`&:has(> .${buttonClasses.root}:is(:active,[data-key-held]):not(:disabled,:first-child,:last-child))` as const]: {
      '--_neighbor-grow': '0.85',
    },
    'gap': componentValue([buttonGroupTokens.standardGap, buttonGroupTokens.gap], 'var(--_group-gap, 12px)'),
  },
  [`&.${buttonGroupClasses.standard} > .${buttonClasses.root}` as const]: {
    flexGrow: `max(0, calc(${rest} + var(${self}) + var(${previous}) + var(${next})))`,
    transition: `border-radius ${motion('spatial')}, ${self} ${motion('spatial')}, ${previous} ${motion('spatial')}, ${next} ${motion('spatial')}`,
  },
  [`&.${buttonGroupClasses.standard}.${buttonGroupClasses.horizontal} > .${buttonClasses.root}` as const]: {
    flexBasis: componentValue([buttonTokens.minWidth, buttonGroupTokens.buttonMinInlineSize], '48px'),
  },
  [`&.${buttonGroupClasses.standard} > ${press}` as const]: { [self]: `calc(${active} - ${rest})` },
  [`&.${buttonGroupClasses.standard} > .${buttonClasses.root}:has(+ ${press})` as const]: {
    [next]: `calc(${adjacent} - ${rest})`,
  },
  [`&.${buttonGroupClasses.standard} > ${press} + .${buttonClasses.root}` as const]: {
    [previous]: `calc(${adjacent} - ${rest})`,
  },
  '@media (prefers-reduced-motion: reduce)': {
    [`& > .${buttonClasses.root}, &.${buttonGroupClasses.standard} > .${buttonClasses.root}` as const]: {
      transition: 'none',
    },
  },
} satisfies StyleObject;

export const buttonGroupRoot = css`
  ${styles}
`;
