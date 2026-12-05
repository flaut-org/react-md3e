import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { circularGraphic } from './circular-progress.styles';
import { progressIndicatorClasses } from '../progress-indicator.classes';
import type { ProgressGraphicProps } from '../progress-graphic.types';

export function CircularProgress({ ownerState, slots, slotProps }: ProgressGraphicProps) {
  const { appearance, thickness, indeterminate, wave } = ownerState;
  const size = appearance === 'wavy' ? 48 : 40;
  const center = size / 2;
  const radius = appearance === 'wavy' ? 20.4 - (thickness - 4) / 2 : center - thickness / 2;
  const path = `M${center} ${center - radius}a${radius} ${radius} 0 1 1 0 ${radius * 2}a${radius} ${radius} 0 1 1 0 ${-radius * 2}`;
  const svgProps = mergeSlotProps<'svg'>(
    {
      className: [
        circularGraphic,
        progressIndicatorClasses.svg,
        progressIndicatorClasses[ownerState.variant],
        progressIndicatorClasses[appearance],
        progressIndicatorClasses[thickness === 8 ? 'thickness8' : 'thickness4'],
        appearance === 'wavy' && wave && progressIndicatorClasses.waveActive,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.svg, ownerState),
  );
  const orbitProps = mergeSlotProps<'g'>(
    { className: progressIndicatorClasses.orbit },
    resolveSlotProps(slotProps?.orbit, ownerState),
  );
  const trackProps = mergeSlotProps<'rect' | 'path'>(
    { className: progressIndicatorClasses.track },
    resolveSlotProps(slotProps?.track, ownerState),
  );
  const circleProps = mergeSlotProps<'path'>(
    { className: progressIndicatorClasses.circle },
    resolveSlotProps(slotProps?.circle, ownerState),
  );

  return createSlotElement(
    slots?.svg ?? 'svg',
    {
      ...svgProps,
      'dangerouslySetInnerHTML': undefined,
      'viewBox': `0 0 ${size} ${size}`,
      'aria-hidden': true,
      'focusable': false,
      'data-md3-progress-svg': '',
      'data-appearance': appearance,
      'data-thickness': thickness,
      'data-indeterminate': indeterminate,
      'data-wave': wave,
    },
    createSlotElement(
      slots?.orbit ?? 'g',
      { ...orbitProps, 'dangerouslySetInnerHTML': undefined, 'data-md3-progress-orbit': '' },
      createSlotElement(
        slots?.track ?? 'path',
        {
          ...trackProps,
          'dangerouslySetInnerHTML': undefined,
          'd': path,
          'pathLength': '100',
          'data-md3-progress-track': '',
        },
        null,
      ),
      createSlotElement(
        slots?.circle ?? 'path',
        {
          ...circleProps,
          'dangerouslySetInnerHTML': undefined,
          'd': path,
          'pathLength': '100',
          'data-md3-progress-active': '',
        },
        null,
      ),
    ),
  );
}
