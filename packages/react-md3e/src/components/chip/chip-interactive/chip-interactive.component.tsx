'use client';

import { useState } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { ChipControl } from '../chip-control/chip-control.component';
import { ChipDelete, deleteChip } from '../chip-delete/chip-delete.component';
import { ChipContent } from '../chip-content/chip-content.component';
import { chipClasses } from '../chip.classes';
import { chipAction } from '../chip.styles';
import { chipOwnerState, renderChipRoot } from '../chip-root-props';
import type { ChipProps } from '../chip.types';

export function ChipInteractive(props: ChipProps) {
  const {
    kind,
    selected: controlled,
    defaultSelected,
    onSelectedChange,
    disabled = false,
    disableRipple,
    onDelete,
    removable = Boolean(onDelete),
    slotProps,
    slots,
    type,
    name,
    value,
    form,
  } = props;
  const [internal, setInternal] = useState(defaultSelected ?? false);
  const selected = controlled ?? internal;
  const ownerState = chipOwnerState(props, selected);
  const actionProps = resolveSlotProps(slotProps?.action, ownerState);
  const formAction = kind === 'assist' || kind === 'suggestion';
  const selectable =
    kind === 'filter' ||
    (kind === 'input' && (controlled !== undefined || defaultSelected !== undefined || onSelectedChange !== undefined));

  return renderChipRoot(
    props,
    ownerState,
    <>
      <ChipControl
        {...mergeSlotProps<'button'>(
          {
            className: `${chipAction} ${chipClasses.action}`,
            onKeyDown(event) {
              if (
                !event.defaultPrevented &&
                removable &&
                onDelete &&
                (event.key === 'Backspace' || event.key === 'Delete')
              ) {
                deleteChip(event, onDelete);
                event.preventDefault();
                event.stopPropagation();
              }
            },
          },
          actionProps,
        )}
        data-md3-chip-action=""
        type={formAction ? (type ?? actionProps?.type ?? 'button') : 'button'}
        name={formAction ? (name ?? actionProps?.name) : undefined}
        value={formAction ? (value ?? actionProps?.value) : undefined}
        form={formAction ? (form ?? actionProps?.form) : undefined}
        disabled={disabled}
        disableRipple={disableRipple}
        control={slots?.action}
        aria-disabled={disabled || undefined}
        aria-pressed={selectable ? selected : undefined}
        pressed={selectable ? selected : undefined}
        onPressedChange={(next, details) => {
          const prevented = details.event.defaultPrevented;
          const result = onSelectedChange?.(details.event, next);

          if (result === false || (!prevented && details.event.defaultPrevented)) {
            details.cancel();
          } else if (controlled === undefined) {
            setInternal(next);
          }
        }}
      >
        <ChipContent {...props} ownerState={ownerState} />
      </ChipControl>
      {removable && <ChipDelete {...props} ownerState={ownerState} />}
    </>,
  );
}
