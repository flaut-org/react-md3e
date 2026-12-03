import type { ElementType } from 'react';
import type { ButtonOwnerState, ButtonProps, ButtonSlotProps, ButtonSlots } from '../../button/button.types';

export type PopoverCloseOwnerState = ButtonOwnerState;
export type PopoverCloseSlots<C extends ElementType = 'button'> = ButtonSlots<C>;
export type PopoverCloseSlotProps<C extends ElementType = 'button'> = ButtonSlotProps<C>;

export type PopoverCloseProps<C extends ElementType = 'button'> = ButtonProps<C>;
