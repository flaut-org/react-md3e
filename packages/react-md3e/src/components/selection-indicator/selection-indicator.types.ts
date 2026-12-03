import type { ElementType } from 'react';
import type { SlotProps } from '../../internal/slots/slots.types';

export interface SelectionIndicatorProps {
  readonly variant: 'checkbox' | 'radio' | 'checkmark';
  readonly checked: boolean;
  readonly indeterminate?: boolean;
  readonly disabled?: boolean;
  readonly error?: boolean;
  /** Private presentation adapter; semantic state remains owned by the parent control. */
  readonly root?: ElementType | undefined;
  readonly rootProps?: SlotProps<'span'> | undefined;
}
