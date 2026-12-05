import type { ElementType, ReactNode } from 'react';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { loadingIndicator, loadingSpinner } from './button-loading-indicator.styles';
import { buttonClasses } from '../button.classes';

export function ButtonLoadingIndicator({
  children,
  component = 'span',
  slotProps,
}: {
  readonly children?: ReactNode;
  readonly component?: ElementType;
  readonly slotProps?: SlotProps<'span'> | undefined;
}) {
  const props = {
    ...mergeSlotProps<'span'>({ className: `${loadingIndicator} ${buttonClasses.loadingIndicator}` }, slotProps),
    'aria-hidden': true as const,
    'data-md3-button-loading': '',
  };

  return createSlotElement(
    component,
    props,
    children ?? <span className={`${loadingSpinner} ${buttonClasses.loadingSpinner}`} />,
  );
}
