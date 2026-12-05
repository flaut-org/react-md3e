import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { linearGraphic } from './linear-progress.styles';
import { progressIndicatorClasses } from '../progress-indicator.classes';
import type { ProgressGraphicProps } from '../progress-graphic.types';

export function LinearProgress({ ownerState, slots, slotProps }: ProgressGraphicProps) {
  const { appearance, thickness, indeterminate, wave } = ownerState;
  const svgProps = mergeSlotProps<'svg'>(
    {
      className: [
        linearGraphic,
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
  const trackProps = mergeSlotProps<'rect' | 'path'>(
    { className: progressIndicatorClasses.track },
    resolveSlotProps(slotProps?.track, ownerState),
  );
  const bar1Props = mergeSlotProps<'rect'>(
    { className: progressIndicatorClasses.bar1 },
    resolveSlotProps(slotProps?.bar1, ownerState),
  );
  const bar2Props = indeterminate
    ? mergeSlotProps<'rect'>(
        { className: progressIndicatorClasses.bar2 },
        resolveSlotProps(slotProps?.bar2, ownerState),
      )
    : undefined;
  const stopProps = mergeSlotProps<'span'>(
    { className: progressIndicatorClasses.stopIndicator },
    resolveSlotProps(slotProps?.stopIndicator, ownerState),
  );

  return (
    <>
      {createSlotElement(
        slots?.svg ?? 'svg',
        {
          ...svgProps,
          'dangerouslySetInnerHTML': undefined,
          'aria-hidden': true,
          'focusable': false,
          'data-md3-progress-svg': '',
          'data-appearance': appearance,
          'data-thickness': thickness,
          'data-indeterminate': indeterminate,
          'data-wave': wave,
        },
        createSlotElement(
          slots?.track ?? 'rect',
          { ...trackProps, 'dangerouslySetInnerHTML': undefined, 'rx': thickness / 2, 'data-md3-progress-track': '' },
          null,
        ),
        createSlotElement(
          slots?.bar1 ?? 'rect',
          { ...bar1Props, 'dangerouslySetInnerHTML': undefined, 'rx': thickness / 2, 'data-md3-progress-active': '' },
          null,
        ),
        indeterminate
          ? createSlotElement(
              slots?.bar2 ?? 'rect',
              {
                ...bar2Props,
                'dangerouslySetInnerHTML': undefined,
                'rx': thickness / 2,
                'data-md3-progress-active': '',
                'data-md3-progress-secondary': '',
              },
              null,
            )
          : null,
      )}
      {createSlotElement(
        slots?.stopIndicator ?? 'span',
        { ...stopProps, 'dangerouslySetInnerHTML': undefined, 'data-md3-progress-stop': '', 'aria-hidden': true },
        null,
      )}
    </>
  );
}
