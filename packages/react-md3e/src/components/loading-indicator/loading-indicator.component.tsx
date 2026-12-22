import type { CSSProperties } from 'react';
import { indicatorState } from '../../internal/indicators/indicator-state';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { loadingIndicatorClasses } from './loading-indicator.classes';
import { loadingRoot, loadingRotor, loadingMorph } from './loading-indicator.styles';
import type { LoadingIndicatorOwnerState, LoadingIndicatorProps } from './loading-indicator.types';

const colorClasses = {
  primary: loadingIndicatorClasses.colorPrimary,
  secondary: loadingIndicatorClasses.colorSecondary,
  tertiary: loadingIndicatorClasses.colorTertiary,
  inherit: loadingIndicatorClasses.colorInherit,
} as const;

/** Passive progress semantics and CSS-only motion; safe in RSC and streamed fallbacks. */
export function LoadingIndicator({
  variant = 'uncontained',
  color = 'primary',
  size,
  value,
  min,
  max,
  slots,
  slotProps,
}: LoadingIndicatorProps) {
  const state = indicatorState(value, min, max);
  const ownerState: LoadingIndicatorOwnerState = {
    variant,
    color,
    size,
    value: state.current,
    min: state.min,
    max: state.max,
    fraction: state.fraction,
    indeterminate: state.indeterminate,
  };
  const variables = { '--_loading-progress': state.fraction } as CSSProperties;
  const rootProps = mergeSlotProps<'span'>(
    {
      className: [
        loadingRoot,
        loadingIndicatorClasses.root,
        loadingIndicatorClasses[variant],
        colorClasses[color],
        state.indeterminate ? loadingIndicatorClasses.indeterminate : loadingIndicatorClasses.determinate,
      ].join(' '),
      style: { ...variables, inlineSize: size, blockSize: typeof size === 'number' ? size : undefined },
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const rotorProps = mergeSlotProps<'span'>(
    { className: `${loadingRotor} ${loadingIndicatorClasses.rotor}` },
    resolveSlotProps(slotProps?.rotor, ownerState),
  );
  const shapeProps = mergeSlotProps<'span'>(
    { className: `${loadingMorph} ${loadingIndicatorClasses.shape}` },
    resolveSlotProps(slotProps?.shape, ownerState),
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
      'data-md3-loading-indicator': '',
      'data-variant': variant,
      'data-color': color,
      'data-indeterminate': state.indeterminate,
    },
    createSlotElement(
      slots?.rotor ?? 'span',
      { ...rotorProps, 'dangerouslySetInnerHTML': undefined, 'aria-hidden': true, 'data-md3-loading-rotor': '' },
      createSlotElement(
        slots?.shape ?? 'span',
        { ...shapeProps, 'dangerouslySetInnerHTML': undefined, 'data-md3-loading-shape': '' },
        null,
      ),
    ),
  );
}

registerSlotComponent(LoadingIndicator, 'root');
