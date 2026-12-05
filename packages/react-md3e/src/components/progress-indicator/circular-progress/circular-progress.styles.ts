import { css } from '@linaria/core';
import { motionEasing } from '../../../styles/theme-tokens';
import { circularWave, waveFrames } from '../progress-geometry';
import type { StyleObject } from '../../../styles/style-object.types';
import { progressIndicatorClasses } from '../progress-indicator.classes';

type CircularWaveSelector =
  `&.${typeof progressIndicatorClasses.wavy}.${typeof progressIndicatorClasses.thickness4 | typeof progressIndicatorClasses.thickness8}.${typeof progressIndicatorClasses.waveActive}${'' | `.${typeof progressIndicatorClasses.indeterminate}`} .${typeof progressIndicatorClasses.circle}`;
type CircularWaveStyles = Record<CircularWaveSelector, { d: string; animation: string }>;

const waves = Object.fromEntries<CircularWaveStyles[keyof CircularWaveStyles]>(
  ([4, 8] as const).flatMap((thickness) => {
    const name = `md3-circular-wave-${thickness}`;
    const path = (phase: number) => circularWave(thickness, phase);

    return [
      [
        `&.${progressIndicatorClasses.wavy}.${progressIndicatorClasses[thickness === 8 ? 'thickness8' : 'thickness4']}.${progressIndicatorClasses.waveActive} .${progressIndicatorClasses.circle}`,
        { d: `path("${path(0)}")`, animation: `${name} 1s linear infinite` } satisfies StyleObject,
      ],
      [
        `&.${progressIndicatorClasses.wavy}.${progressIndicatorClasses[thickness === 8 ? 'thickness8' : 'thickness4']}.${progressIndicatorClasses.waveActive}.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.circle}`,
        {
          d: `path("${path(0)}")`,
          animation: `${name} 1s linear infinite, md3-circular-sweep 1333ms ${motionEasing('spatial', 'default')} infinite`,
        } satisfies StyleObject,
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
  'display': 'block',
  'inlineSize': '100%',
  'blockSize': '100%',
  'overflow': 'visible',
  'transformOrigin': 'center',
  'fill': 'none',
  'strokeWidth': 'var(--_progress-thickness)',
  'strokeLinecap': 'round',
  [`&.${progressIndicatorClasses.indeterminate}` as const]: { animation: 'md3-circular-turn 1568ms linear infinite' },
  [`&.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.circle}` as const]: {
    strokeDasharray: '25 75',
    strokeDashoffset: '0',
    animation: `md3-circular-sweep 1333ms ${motionEasing('spatial', 'default')} infinite`,
  },
  [`&.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.track}` as const]: {
    strokeDasharray: 'max(0, calc(75 - 2 * var(--_progress-gap))) 100',
    strokeDashoffset: 'calc(-25 - var(--_progress-gap))',
    animation: `md3-circular-track 1333ms ${motionEasing('spatial', 'default')} infinite`,
  },
  [`& .${progressIndicatorClasses.orbit}` as const]: { transformOrigin: 'center', transformBox: 'view-box' },
  [`&.${progressIndicatorClasses.indeterminate} .${progressIndicatorClasses.orbit}` as const]: {
    animation: `md3-circular-orbit 5332ms ${motionEasing('spatial')} infinite`,
  },
  '@keyframes md3-circular-orbit': orbitFrames,
  '@keyframes md3-circular-track': {
    '0%': {
      strokeDasharray: 'max(0, calc(95 - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-5 - var(--_progress-gap))',
    },
    '50%': {
      strokeDasharray: 'max(0, calc(25 - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-95 - var(--_progress-gap))',
    },
    '100%': {
      strokeDasharray: 'max(0, calc(95 - 2 * var(--_progress-gap))) 100',
      strokeDashoffset: 'calc(-5 - var(--_progress-gap))',
    },
  },
  '@keyframes md3-circular-turn': { to: { transform: 'rotate(360deg)' } },
  '@keyframes md3-circular-sweep': {
    '0%': { strokeDasharray: '5 95', strokeDashoffset: '0' },
    '100%': { strokeDasharray: '5 95', strokeDashoffset: '0' },
    '50%': { strokeDasharray: '75 25', strokeDashoffset: '-20' },
  },
  '@supports (d: path("M0 0L1 1"))': waves,
} satisfies StyleObject;

export const circularGraphic = css`
  ${root}
`;
