'use client';

import { useContext } from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { registerSlotComponent, renderSlotElement } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { Button } from '../../button/button.component';
import type { ButtonSlotProps } from '../../button/button.types';
import { ButtonGroupContext } from '../contexts/button-group.context';
import type {
  ButtonGroupButtonOwnerState,
  ButtonGroupButtonProps,
  ButtonGroupButtonSlotProps,
} from '../button-group.types';

function resolveButtonSlots(
  slotProps: ButtonGroupButtonSlotProps | undefined,
  ownerState: ButtonGroupButtonOwnerState,
): ButtonSlotProps {
  const root = resolveSlotProps(slotProps?.root, ownerState);
  const startIcon = resolveSlotProps(slotProps?.startIcon, ownerState);
  const endIcon = resolveSlotProps(slotProps?.endIcon, ownerState);
  const label = resolveSlotProps(slotProps?.label, ownerState);
  const loadingIndicator = resolveSlotProps(slotProps?.loadingIndicator, ownerState);

  return {
    ...(root ? { root } : {}),
    ...(startIcon ? { startIcon } : {}),
    ...(endIcon ? { endIcon } : {}),
    ...(label ? { label } : {}),
    ...(loadingIndicator ? { loadingIndicator } : {}),
  };
}

export function ButtonGroupButton({
  value,
  children,
  shape = 'round',
  startIcon,
  endIcon,
  disabled = false,
  loading = false,
  loadingIndicator,
  fullWidth = false,
  disableRipple = false,
  slots,
  slotProps,
}: ButtonGroupButtonProps) {
  const group = useContext(ButtonGroupContext);

  if (!group) {
    throw new TypeError('ButtonGroupButton must be inside ButtonGroup.');
  }

  const unavailable = disabled || group.disabled || loading;
  const buttonProps = {
    children,
    shape,
    startIcon,
    endIcon,
    loading,
    loadingIndicator,
    fullWidth,
    disableRipple,
    size: group.size,
    variant: group.variant,
    ...(slots ? { slots } : {}),
  };
  const ownerState: ButtonGroupButtonOwnerState = {
    value,
    selectionMode: group.selectionMode,
    shape,
    loading,
    fullWidth,
    disableRipple,
    size: group.size,
    variant: group.variant,
    disabled: unavailable,
    selected: undefined,
  };

  if (group.selectionMode === 'none') {
    return <Button {...buttonProps} disabled={unavailable} slotProps={resolveButtonSlots(slotProps, ownerState)} />;
  }

  return (
    <Toggle
      value={value}
      disabled={unavailable}
      render={(nativeProps, state) =>
        renderSlotElement(
          <Button
            {...buttonProps}
            disabled={state.disabled}
            selected={state.pressed}
            slotProps={resolveButtonSlots(slotProps, {
              ...ownerState,
              disabled: state.disabled,
              selected: state.pressed,
            })}
          />,
          nativeProps,
        )
      }
    />
  );
}

registerSlotComponent(ButtonGroupButton);
