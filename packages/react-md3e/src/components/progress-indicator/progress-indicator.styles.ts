import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { progressIndicatorClasses } from './progress-indicator.classes';
import { progressIndicatorTokens } from './progress-indicator.tokens';

const root = {
  ...nativeHidden,
  '--_progress-thickness': '4px',
  '--_progress-track-color': `var(${progressIndicatorTokens.trackColor}, var(--md-progress-track-color, ${color('secondaryContainer')}))`,
  'display': 'inline-block',
  'position': 'relative',
  'boxSizing': 'border-box',
  'verticalAlign': 'middle',
  'flexShrink': 0,
  'inlineSize': `var(${progressIndicatorTokens.size}, 100%)`,
  'blockSize': 4,
  'color': `var(${progressIndicatorTokens.activeColor}, var(--md-progress-active-color, ${color('primary')}))`,
  [`&:where(.${progressIndicatorClasses.colorSecondary})` as const]: {
    color: `var(${progressIndicatorTokens.activeColor}, ${color('secondary')})`,
  },
  [`&:where(.${progressIndicatorClasses.colorTertiary})` as const]: {
    color: `var(${progressIndicatorTokens.activeColor}, ${color('tertiary')})`,
  },
  [`&:where(.${progressIndicatorClasses.colorInherit})` as const]: {
    color: `var(${progressIndicatorTokens.activeColor}, inherit)`,
  },
  [`&.${progressIndicatorClasses.thickness8}` as const]: { '--_progress-thickness': '8px', 'blockSize': 8 },
  [`&.${progressIndicatorClasses.linear}.${progressIndicatorClasses.wavy}` as const]: {
    blockSize: 'calc(6px + var(--_progress-thickness))',
  },
  [`&.${progressIndicatorClasses.circular}` as const]: {
    inlineSize: `var(${progressIndicatorTokens.size}, var(--md-progress-size, 40px))`,
    blockSize: 'max-content',
    aspectRatio: '1',
  },
  [`&.${progressIndicatorClasses.circular}.${progressIndicatorClasses.wavy}` as const]: {
    inlineSize: `var(${progressIndicatorTokens.size}, var(--md-progress-size, 48px))`,
  },
  [`& .${progressIndicatorClasses.track}` as const]: {
    stroke: 'var(--_progress-track-color)',
    strokeDasharray: 'max(0, calc(100 - var(--_progress) - var(--_progress-gap))) 100',
    strokeDashoffset: 'calc(-1 * (var(--_progress) + var(--_progress-gap)))',
    transition: `stroke-dasharray ${motion('effects')}, stroke-dashoffset ${motion('effects')}`,
  },
  [`&.${progressIndicatorClasses.circular} .${progressIndicatorClasses.track}` as const]: {
    strokeDasharray: 'max(0, calc(100 - var(--_progress) - 2 * var(--_progress-gap))) 100',
  },
  [`& :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2}, .${progressIndicatorClasses.circle})` as const]:
    {
      stroke: 'currentColor',
      strokeDasharray: 'var(--_progress) 100',
      transition: `stroke-dasharray ${motion('effects')}`,
    },
  [`&.${progressIndicatorClasses.empty} :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.circle})` as const]:
    {
      visibility: 'hidden',
    },
  [`&.${progressIndicatorClasses.trackHidden} .${progressIndicatorClasses.track}` as const]: { visibility: 'hidden' },
  [`&.${progressIndicatorClasses.empty} .${progressIndicatorClasses.track}` as const]: {
    strokeDasharray: 'none',
    strokeDashoffset: 0,
  },
  [`&.${progressIndicatorClasses.linear} :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2})` as const]:
    {
      stroke: 'none',
      fill: 'currentColor',
      transition: `width ${motion('effects')}, x ${motion('effects')}`,
    },
  [`&.${progressIndicatorClasses.linear} .${progressIndicatorClasses.track}` as const]: {
    stroke: 'none',
    fill: 'var(--_progress-track-color)',
    transition: `width ${motion('effects')}, x ${motion('effects')}`,
  },
  [`&.${progressIndicatorClasses.linear}.${progressIndicatorClasses.indeterminate} :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2}, .${progressIndicatorClasses.track})` as const]:
    {
      transition: 'none',
    },
  [`&.${progressIndicatorClasses.linear}.${progressIndicatorClasses.empty} .${progressIndicatorClasses.svg}` as const]:
    { '--_linear-active-width': '0%' },
  [`&.${progressIndicatorClasses.linear}.${progressIndicatorClasses.empty} .${progressIndicatorClasses.track}` as const]:
    {
      x: '0',
      width: '100%',
    },
  [`&.${progressIndicatorClasses.linear}:dir(rtl) .${progressIndicatorClasses.svg}, &.${progressIndicatorClasses.linear}[dir='rtl'] .${progressIndicatorClasses.svg}` as const]:
    {
      transform: 'scaleX(-1)',
    },
  [`& .${progressIndicatorClasses.stopIndicator}` as const]: {
    position: 'absolute',
    insetInlineEnd: 0,
    insetBlockStart: '50%',
    transform: 'translateY(-50%)',
    inlineSize: `var(${progressIndicatorTokens.stopIndicatorSize}, 4px)`,
    blockSize: `var(${progressIndicatorTokens.stopIndicatorSize}, 4px)`,
    borderRadius: '50%',
    backgroundColor: 'currentColor',
  },
  [`&:is(.${progressIndicatorClasses.complete}, .${progressIndicatorClasses.indeterminate}) .${progressIndicatorClasses.stopIndicator}` as const]:
    {
      display: 'none',
    },
  '@media (prefers-reduced-motion: reduce)': {
    [`&.${progressIndicatorClasses.root}:is(.${progressIndicatorClasses.linear}, .${progressIndicatorClasses.circular}):is(.${progressIndicatorClasses.flat}, .${progressIndicatorClasses.wavy}):is(.${progressIndicatorClasses.determinate}, .${progressIndicatorClasses.indeterminate}):is(.${progressIndicatorClasses.thickness4}, .${progressIndicatorClasses.thickness8}) :is(.${progressIndicatorClasses.svg}, .${progressIndicatorClasses.orbit}, .${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2}, .${progressIndicatorClasses.circle}, .${progressIndicatorClasses.track})` as const]:
      { animation: 'none', transition: 'none' },
  },
  '@media (forced-colors: active)': {
    '--_progress-track-color': 'GrayText',
    'color': 'Highlight',
    [`& .${progressIndicatorClasses.track}` as const]: { stroke: 'GrayText' },
    [`& :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2}, .${progressIndicatorClasses.circle})` as const]:
      {
        stroke: 'Highlight',
      },
    [`&.${progressIndicatorClasses.linear} :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2})` as const]:
      {
        stroke: 'none',
        fill: 'Highlight',
      },
    [`&.${progressIndicatorClasses.linear} .${progressIndicatorClasses.track}` as const]: {
      stroke: 'none',
      fill: 'GrayText',
    },
    [`& .${progressIndicatorClasses.stopIndicator}` as const]: { backgroundColor: 'Highlight' },
  },
} satisfies StyleObject;

export const progressRoot = css`
  ${root}
`;
