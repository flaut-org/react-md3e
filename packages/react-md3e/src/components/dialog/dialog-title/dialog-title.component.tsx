'use client';

import { createElement } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent, slotRender } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { dialogTitleClasses } from './dialog-title.classes';
import { dialogTitle, dialogIcon } from './dialog-title.styles';
import type { DialogTitleOwnerState, DialogTitleProps } from './dialog-title.types';

export function DialogTitle({ icon, children, slots, slotProps }: DialogTitleProps) {
  const ownerState: DialogTitleOwnerState = { children, icon, hasIcon: icon != null };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const rootClassName = [dialogTitle, dialogTitleClasses.root, ownerState.hasIcon && dialogTitleClasses.hasIcon]
    .filter(Boolean)
    .join(' ');

  return (
    <BaseDialog.Title
      {...mergeSlotProps<'h2'>({ className: rootClassName }, rootProps)}
      data-md3-dialog-title=""
      data-has-icon={ownerState.hasIcon}
      render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
    >
      {ownerState.hasIcon &&
        createSlotElement(
          slots?.icon ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${dialogIcon} ${dialogTitleClasses.icon}` },
              resolveSlotProps(slotProps?.icon, ownerState),
            ),
            'aria-hidden': true,
          },
          icon,
        )}
      {children}
    </BaseDialog.Title>
  );
}

registerSlotComponent(DialogTitle);
