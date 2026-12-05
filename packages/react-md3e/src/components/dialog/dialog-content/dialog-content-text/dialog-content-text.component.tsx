'use client';

import { createElement } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { mergeSlotProps } from '../../../../internal/slots/merge-slot-props';
import { registerSlotComponent, slotRender } from '../../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../../internal/slots/resolve-slot-props';
import { dialogContentTextClasses } from './dialog-content-text.classes';
import { dialogContentText } from './dialog-content-text.styles';
import type { DialogContentTextOwnerState, DialogContentTextProps } from './dialog-content-text.types';

export function DialogContentText({ children, slots, slotProps }: DialogContentTextProps) {
  const ownerState: DialogContentTextOwnerState = { children };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);

  return (
    <BaseDialog.Description
      {...mergeSlotProps<'p'>({ className: `${dialogContentText} ${dialogContentTextClasses.root}` }, rootProps)}
      render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
    >
      {children}
    </BaseDialog.Description>
  );
}

registerSlotComponent(DialogContentText);
