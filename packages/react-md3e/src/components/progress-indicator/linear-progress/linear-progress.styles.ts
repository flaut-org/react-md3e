/**
 * Indeterminate motion parameters adapted from MUI LinearProgress (MIT).
 * Copyright (c) 2014 Call-Em-All. See licenses/mui-material.txt and THIRD_PARTY_NOTICES.md.
 */
import { css } from '@linaria/core';
import { linearWaveMask } from '../progress-geometry';
import type { StyleObject } from '../../../styles/style-object.types';
import { progressIndicatorClasses } from '../progress-indicator.classes';
import { motion } from '../../../styles/theme-tokens';

const passes =
  'md3-linear-first 2100ms cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite, md3-linear-second 2100ms cubic-bezier(0.165, 0.84, 0.44, 1) -950ms infinite';

// WebKit can compute CSS image masks for SVG rects without applying them.
// Mask the outer SVG instead: only the wave moves, the second layer reveals the straight track.
const waves = Object.fromEntries(
  ([4, 8] as const).flatMap((thickness) =>
    [false, true].map((indeterminate) => {
      const wavelength = indeterminate ? 20 : 40;
      const animation = `md3-linear-wave-${wavelength} 1s linear infinite`;
      const weight = progressIndicatorClasses[thickness === 8 ? 'thickness8' : 'thickness4'];
      const variant = progressIndicatorClasses[indeterminate ? 'indeterminate' : 'determinate'];

      return [
        `&.${progressIndicatorClasses.wavy}.${weight}.${variant}`,
        {
          // Keep two layers at the suppressed endpoints. Chromium drops the second
          // mask-size transition if the previous mask had only one layer.
          maskImage: 'linear-gradient(black, black), none',
          maskSize: `${wavelength}px ${thickness + 6}px, var(--_linear-track-width, 100%) 100%`,
          [`&.${progressIndicatorClasses.waveActive}` as const]: {
            maskImage: `${linearWaveMask(thickness, wavelength)}, var(--_linear-track-mask)`,
            maskRepeat: 'repeat-x, no-repeat',
            maskPosition: '0 50%, 100% 0',
            animation: indeterminate ? `${passes}, ${animation}` : animation,
          },
        } satisfies StyleObject,
      ];
    }),
  ),
) as Record<`&${string}`, StyleObject>;
// Numerical choreography from MUI LinearProgress 5eb2eee; see component docs for provenance.
// Each pair contains the trailing/leading edges as percentages of the whole track.
const firstTail = '--md3e-progress-linear-first-tail';
const firstHead = '--md3e-progress-linear-first-head';
const secondTail = '--md3e-progress-linear-second-tail';
const secondHead = '--md3e-progress-linear-second-head';
// Webpack/cssnano can shorten zero units in initial-value. Length-percentage accepts that
// unitless zero, keeping registrations valid while every animated edge remains a percentage.
const registrations = Object.fromEntries(
  [firstTail, firstHead, secondTail, secondHead].map((name) => [
    `@property ${name}`,
    { syntax: '"<length-percentage>"', inherits: 'true', initialValue: '0px' },
  ]),
) as Record<`@property --${string}`, { syntax: string; inherits: 'true'; initialValue: string }>;
// Do not cut a gap for a pass parked just outside the viewport.
const gap = (tail: string, head: string) =>
  `clamp(0px, calc((min(100%, var(${head})) - max(0%, var(${tail}))) * 10000), 4px)`;

// Sort the two clipped intervals. If they overlap, collapse the intervening
// track to zero length so that the polygon never doubles back on itself.
const trackIntervals = {
  '--_first-gap': gap(firstTail, firstHead),
  '--_second-gap': gap(secondTail, secondHead),
  '--_first-start': `clamp(0%, var(${firstTail}) - var(--_first-gap), 100%)`,
  '--_first-end': `clamp(0%, var(${firstHead}) + var(--_first-gap), 100%)`,
  '--_second-start': `clamp(0%, var(${secondTail}) - var(--_second-gap), 100%)`,
  '--_second-end': `clamp(0%, var(${secondHead}) + var(--_second-gap), 100%)`,
  '--_left-end': 'min(var(--_first-start), var(--_second-start))',
  '--_middle-start': 'min(var(--_first-end), var(--_second-end))',
  '--_middle-end': 'max(var(--_middle-start), var(--_first-start), var(--_second-start))',
  '--_right-start': 'max(var(--_first-end), var(--_second-end))',
  '--_linear-track-mask':
    'linear-gradient(to right, #000 var(--_left-end), transparent var(--_left-end) var(--_middle-start), #000 var(--_middle-start) var(--_middle-end), transparent var(--_middle-end) var(--_right-start), #000 var(--_right-start))',
} satisfies StyleObject;
const root = {
  ...registrations,
  ...waves,
  '--_linear-active-width': 'max(var(--_progress-thickness), calc(var(--_progress) * 1%))',
  [firstTail]: '0%',
  [firstHead]: '25%',
  [secondTail]: '110%',
  [secondHead]: '110%',
  'display': 'block',
  'inlineSize': '100%',
  'blockSize': '100%',
  'overflow': 'visible',
  'transformOrigin': 'center',
  [`& :is(.${progressIndicatorClasses.track}, .${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2})` as const]:
    {
      y: 'calc(50% - var(--_progress-thickness) / 2)',
      height: 'var(--_progress-thickness)',
    },
  [`& :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2})` as const]: {
    x: 0,
    width: 'var(--_linear-active-width)',
  },
  [`& .${progressIndicatorClasses.track}` as const]: {
    x: 'calc(var(--_linear-active-width) + 4px)',
    width: 'max(0px, calc(100% - var(--_linear-active-width) - 4px))',
  },
  [`&.${progressIndicatorClasses.indeterminate}` as const]: {
    ...trackIntervals,
    overflow: 'hidden',
    animation: passes,
  },
  [`&.${progressIndicatorClasses.indeterminate} :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2})` as const]:
    {
      x: `var(${firstTail})`,
      width: `calc(var(${firstHead}) - var(${firstTail}))`,
    },
  [`&.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.bar2}` as const]: {
    x: `var(${secondTail})`,
    width: `calc(var(${secondHead}) - var(${secondTail}))`,
  },
  [`&.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.track}` as const]: {
    x: 0,
    width: '100%',
    clipPath:
      'polygon(0 0, var(--_left-end) 0, var(--_left-end) 100%, var(--_middle-start) 100%, var(--_middle-start) 0, var(--_middle-end) 0, var(--_middle-end) 100%, var(--_right-start) 100%, var(--_right-start) 0, 100% 0, 100% 100%, 0 100%)',
  },
  [`&.${progressIndicatorClasses.waveActive} :is(.${progressIndicatorClasses.bar1}, .${progressIndicatorClasses.bar2})` as const]:
    {
      y: '0',
      height: '100%',
    },
  [`&.${progressIndicatorClasses.determinate}.${progressIndicatorClasses.wavy}` as const]: {
    // Animate the track layer's size, not gradient stops. WebKit otherwise
    // paints the final mask immediately during a determinate value change.
    '--_linear-track-mask': 'linear-gradient(black, black)',
    '--_linear-track-width': 'calc((100 - var(--_progress)) * 1% - 2px)',
    'transition': `mask-size ${motion('effects')}`,
  },
  '@keyframes md3-linear-first': {
    '0%': { [firstTail]: '-35%', [firstHead]: '0%' },
    '60%': { [firstTail]: '100%', [firstHead]: '190%' },
    '100%': { [firstTail]: '100%', [firstHead]: '190%' },
  },
  '@keyframes md3-linear-second': {
    '0%': { [secondTail]: '-200%', [secondHead]: '0%' },
    '60%': { [secondTail]: '107%', [secondHead]: '108%' },
    '100%': { [secondTail]: '107%', [secondHead]: '108%' },
  },
  '@keyframes md3-linear-wave-40': { to: { maskPosition: '40px 50%, 100% 0' } },
  '@keyframes md3-linear-wave-20': { to: { maskPosition: '20px 50%, 100% 0' } },
  '@media (prefers-reduced-motion: reduce)': {
    [`&.${progressIndicatorClasses.indeterminate}` as const]: { animation: 'none' },
  },
} satisfies StyleObject;

export const linearGraphic = css`
  ${root}
`;
