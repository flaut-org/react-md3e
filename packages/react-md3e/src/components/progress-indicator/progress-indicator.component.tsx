import type { CSSProperties } from 'react';
import { indicatorState } from '../../internal/indicators/indicator-state';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { progressRoot } from './progress-indicator.styles';
import { progressIndicatorClasses } from './progress-indicator.classes';
import { LinearProgress } from './linear-progress/linear-progress.component';
import { CircularProgress } from './circular-progress/circular-progress.component';
import type { ProgressIndicatorOwnerState, ProgressIndicatorProps } from './progress-indicator.types';

const colorClasses = {
  primary: progressIndicatorClasses.colorPrimary,
  secondary: progressIndicatorClasses.colorSecondary,
  tertiary: progressIndicatorClasses.colorTertiary,
  inherit: progressIndicatorClasses.colorInherit,
} as const;

/** A passive RSC progress display; no client context, observers or SVG generation during animation. */
export function ProgressIndicator({
  type = 'linear',
  appearance = 'flat',
  variant,
  value,
  min,
  max,
  thickness = 4,
  color = 'primary',
  size,
  slots,
  slotProps,
}: ProgressIndicatorProps) {
  if (variant === 'determinate' && value == null) {
    throw new TypeError('Determinate progress requires a numeric value.');
  }

  if (thickness !== 4 && thickness !== 8) {
    throw new TypeError('MD3 progress thickness must be 4 or 8.');
  }

  const state = indicatorState(variant === 'indeterminate' ? null : value, min, max);
  const radius = appearance === 'wavy' ? 20.4 - (thickness - 4) / 2 : 20 - thickness / 2;
  const gap = type === 'circular' ? ((4 + thickness) / (radius * Math.PI * 2)) * 100 : 0;
  const trackVisible = state.indeterminate
    ? type === 'linear' || appearance === 'wavy'
    : state.fraction === 0 || (type === 'linear' ? state.fraction < 1 : state.fraction * 100 + gap * 2 < 100);
  const variables = { '--_progress': state.fraction * 100, '--_progress-gap': gap } as CSSProperties;
  const ownerState: ProgressIndicatorOwnerState = {
    type,
    variant: state.indeterminate ? 'indeterminate' : 'determinate',
    appearance,
    color,
    thickness,
    size,
    value: state.current,
    min: state.min,
    max: state.max,
    fraction: state.fraction,
    indeterminate: state.indeterminate,
    wave: state.indeterminate || (state.fraction > 0.1 && state.fraction < 0.95),
    trackVisible,
  };
  const rootProps = mergeSlotProps<'span'>(
    {
      className: [
        progressRoot,
        progressIndicatorClasses.root,
        progressIndicatorClasses[type],
        progressIndicatorClasses[ownerState.variant],
        progressIndicatorClasses[appearance],
        progressIndicatorClasses[thickness === 8 ? 'thickness8' : 'thickness4'],
        colorClasses[color],
        !state.indeterminate && state.fraction === 0 && progressIndicatorClasses.empty,
        !state.indeterminate && state.fraction === 1 && progressIndicatorClasses.complete,
        !trackVisible && progressIndicatorClasses.trackHidden,
        appearance === 'wavy' && ownerState.wave && progressIndicatorClasses.waveActive,
      ]
        .filter(Boolean)
        .join(' '),
      style: {
        ...variables,
        inlineSize: size,
        blockSize: type === 'circular' && typeof size === 'number' ? size : undefined,
      },
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(
    slots?.root ?? 'span',
    {
      ...rootProps,
      'dangerouslySetInnerHTML': undefined,
      'role': 'progressbar',
      'aria-valuemin': state.min,
      'aria-valuemax': state.max,
      'aria-valuenow': state.current,
      'data-md3-progress-indicator': '',
      'data-type': type,
      'data-appearance': appearance,
      'data-color': color,
      'data-thickness': thickness,
      'data-indeterminate': state.indeterminate,
      'data-empty': !state.indeterminate && state.fraction === 0,
      'data-complete': !state.indeterminate && state.fraction === 1,
      'data-track-visible': trackVisible,
    },
    type === 'linear' ? (
      // A moving pass has no meaningful starting position for a measured value.
      <LinearProgress key={ownerState.variant} ownerState={ownerState} slots={slots} slotProps={slotProps} />
    ) : (
      <CircularProgress ownerState={ownerState} slots={slots} slotProps={slotProps} />
    ),
  );
}

registerSlotComponent(ProgressIndicator, 'root');
