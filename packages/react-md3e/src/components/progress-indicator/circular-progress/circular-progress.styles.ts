import { css } from '@linaria/core';
import { circularWave, waveFrames } from '../progress-geometry';
import type { StyleObject } from '../../../styles/style-object.types';
import { progressIndicatorClasses } from '../progress-indicator.classes';

// Fixed reference choreography, not an overshooting finite-transition spring. See the design guide
// and THIRD_PARTY_NOTICES.md for the pinned m3e source and single-path SVG adaptation.
const arcEasing = 'cubic-bezier(0.4, 0, 0.2, 1)';
const sweepEasing = 'cubic-bezier(0.3333333333, 0, 0.6666666667, 1)';
const flatSweep = `md3-circular-sweep 1333ms ${arcEasing} infinite`;
const wavySweep = `md3-circular-wavy-sweep 6300ms ${sweepEasing} infinite`;
const wavyTrack = `md3-circular-wavy-track 6300ms ${sweepEasing} infinite`;

function wavySweepBounds(thickness: 4 | 8) {
  const radius = 20.4 - (thickness - 4) / 2;
  const padding = (200 * thickness) / (2 * Math.PI * radius);

  return {
    '--_progress-circular-min': String(5 + padding),
    '--_progress-circular-max': String(700 / 9 - padding),
  } satisfies StyleObject;
}

type CircularWaveSelector =
  `&.${typeof progressIndicatorClasses.wavy}.${typeof progressIndicatorClasses.thickness4 | typeof progressIndicatorClasses.thickness8}.${typeof progressIndicatorClasses.waveActive}${'' | `.${typeof progressIndicatorClasses.indeterminate}`} .${typeof progressIndicatorClasses.circle}`;
type CircularWaveStyles = Record<CircularWaveSelector, { d: string; animation: string }>;

const waves = Object.fromEntries<CircularWaveStyles[keyof CircularWaveStyles]>(
  ([4, 8] as const).flatMap((thickness) => {
    const selector = `&.${progressIndicatorClasses.wavy}.${progressIndicatorClasses[thickness === 8 ? 'thickness8' : 'thickness4']}.${progressIndicatorClasses.waveActive}`;
    const d = `path("${circularWave(thickness, 0)}")`;
    const animation = `md3-circular-wave-${thickness} 1s linear infinite`;

    return [
      [`${selector} .${progressIndicatorClasses.circle}`, { d, animation } satisfies StyleObject],
      [
        `${selector}.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.circle}`,
        { d, animation: `${animation}, ${wavySweep}` } satisfies StyleObject,
      ],
    ];
  }),
) as CircularWaveStyles;
const waveKeyframes = Object.fromEntries(
  ([4, 8] as const).map((thickness) => [
    `@keyframes md3-circular-wave-${thickness}`,
    waveFrames((phase) => circularWave(thickness, phase)),
  ]),
) as Record<`@keyframes ${string}`, ReturnType<typeof waveFrames>>;
const orbitFrames = Object.fromEntries(
  Array.from({ length: 9 }, (_, index) => [`${index * 12.5}%`, { transform: `rotate(${index * 135}deg)` }]),
) as Record<`${number}%`, { transform: string }>;
const root = {
  ...waveKeyframes,
  ...wavySweepBounds(4),
  'display': 'block',
  'inlineSize': '100%',
  'blockSize': '100%',
  'overflow': 'visible',
  'transformOrigin': 'center',
  'fill': 'none',
  'strokeWidth': 'var(--_progress-thickness)',
  'strokeLinecap': 'round',
  [`&.${progressIndicatorClasses.thickness8}` as const]: {
    ...wavySweepBounds(8),
  },
  [`&.${progressIndicatorClasses.indeterminate} :is(.${progressIndicatorClasses.circle}, .${progressIndicatorClasses.track})` as const]:
    { transition: 'none' },
  [`&.${progressIndicatorClasses.flat}.${progressIndicatorClasses.indeterminate}` as const]: {
    animation: `md3-circular-turn ${(1333 * 360) / 306}ms linear infinite`,
    [`& .${progressIndicatorClasses.circle}` as const]: {
      strokeDasharray: `${100 / 36} ${100 - 100 / 36}`,
      strokeDashoffset: String(100 / 72),
      animation: flatSweep,
    },
    [`& .${progressIndicatorClasses.track}` as const]: { visibility: 'hidden' },
    [`& .${progressIndicatorClasses.orbit}` as const]: {
      animation: `md3-circular-orbit 5332ms ${arcEasing} infinite`,
    },
  },
  [`& .${progressIndicatorClasses.orbit}` as const]: { transformOrigin: 'center', transformBox: 'view-box' },
  [`&.${progressIndicatorClasses.wavy}.${progressIndicatorClasses.indeterminate}` as const]: {
    [`& .${progressIndicatorClasses.circle}` as const]: {
      strokeDasharray: 'var(--_progress-circular-min) 100',
      strokeDashoffset: 0,
      animation: wavySweep,
    },
    [`& .${progressIndicatorClasses.track}` as const]: {
      strokeDasharray: 'max(0, calc(100 - var(--_progress-circular-min) - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-1 * (var(--_progress-circular-min) + var(--_progress-gap)))',
      animation: wavyTrack,
    },
    [`& .${progressIndicatorClasses.orbit}` as const]: { animation: 'md3-circular-wavy-turn 1575ms linear infinite' },
  },
  '@keyframes md3-circular-orbit': orbitFrames,
  '@keyframes md3-circular-turn': { to: { transform: 'rotate(360deg)' } },
  '@keyframes md3-circular-sweep': {
    '0%': { strokeDasharray: `${100 / 36} ${100 - 100 / 36}`, strokeDashoffset: String(100 / 72) },
    '100%': { strokeDasharray: `${100 / 36} ${100 - 100 / 36}`, strokeDashoffset: String(100 / 72) },
    '50%': { strokeDasharray: `${700 / 9} ${200 / 9}`, strokeDashoffset: String(350 / 9) },
  },
  '@keyframes md3-circular-wavy-turn': {
    '0%': { transform: 'rotate(0deg)' },
    '10%': { transform: 'rotate(90deg)' },
    '100%': { transform: 'rotate(360deg)' },
  },
  '@keyframes md3-circular-wavy-sweep': {
    '0%': { strokeDasharray: 'var(--_progress-circular-min) 100' },
    '25%': { strokeDasharray: 'var(--_progress-circular-min) 100' },
    '50%': { strokeDasharray: 'var(--_progress-circular-max) 100' },
    '75%': { strokeDasharray: 'var(--_progress-circular-max) 100' },
    '100%': { strokeDasharray: 'var(--_progress-circular-min) 100' },
  },
  '@keyframes md3-circular-wavy-track': {
    '0%': {
      strokeDasharray: 'max(0, calc(100 - var(--_progress-circular-min) - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-1 * (var(--_progress-circular-min) + var(--_progress-gap)))',
    },
    '25%': {
      strokeDasharray: 'max(0, calc(100 - var(--_progress-circular-min) - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-1 * (var(--_progress-circular-min) + var(--_progress-gap)))',
    },
    '100%': {
      strokeDasharray: 'max(0, calc(100 - var(--_progress-circular-min) - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-1 * (var(--_progress-circular-min) + var(--_progress-gap)))',
    },
    '50%': {
      strokeDasharray: 'max(0, calc(100 - var(--_progress-circular-max) - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-1 * (var(--_progress-circular-max) + var(--_progress-gap)))',
    },
    '75%': {
      strokeDasharray: 'max(0, calc(100 - var(--_progress-circular-max) - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-1 * (var(--_progress-circular-max) + var(--_progress-gap)))',
    },
  },
  '@supports (d: path("M0 0L1 1"))': waves,
} satisfies StyleObject;

export const circularGraphic = css`
  ${root}
`;
