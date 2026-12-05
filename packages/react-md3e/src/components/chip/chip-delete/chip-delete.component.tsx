'use client';

import type { SyntheticEvent } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { chipClasses } from '../chip.classes';
import { ChipControl } from '../chip-control/chip-control.component';
import { chipDelete, chipGlyph } from '../chip.styles';
import type { ChipOwnerState, ChipProps } from '../chip.types';

export function deleteChip(event: SyntheticEvent<HTMLElement>, onDelete: ChipProps['onDelete']) {
  const root = event.currentTarget.closest('[data-md3-chip]');
  const set = root?.closest<HTMLElement>('[data-md3-chip-set]');
  const chips = set ? [...set.querySelectorAll<HTMLElement>('[data-md3-chip]')] : [];
  const index = root ? chips.indexOf(root as HTMLElement) : -1;
  const neighbors = [...chips.slice(index + 1), ...chips.slice(0, index).reverse()];

  onDelete?.(event);

  if (set && root && !event.defaultPrevented && onDelete) {
    queueMicrotask(() => {
      if (!root.isConnected) {
        const target = neighbors
          .filter((chip) => chip.isConnected)
          .map((chip) => chip.querySelector<HTMLElement>('button:not(:disabled):not([aria-disabled="true"]), a[href]'))
          .find(Boolean);

        if (target) {
          target.focus();
        } else {
          set.tabIndex = -1;
          set.focus();
        }
      }
    });
  }
}

export function ChipDelete({
  label,
  deleteLabel,
  deleteIcon,
  onDelete,
  slots,
  slotProps,
  disabled,
  disableRipple,
  ownerState,
}: ChipProps & { readonly ownerState: ChipOwnerState }) {
  const DeleteIcon = slots?.deleteIcon ?? 'span';
  const deleteProps = resolveSlotProps(slotProps?.deleteButton, ownerState);

  return (
    <ChipControl
      {...mergeSlotProps<'button'>(
        {
          className: `${chipDelete} ${chipClasses.deleteButton}`,
          onClick(event) {
            if (!event.defaultPrevented) {
              event.stopPropagation();
              deleteChip(event, onDelete);
            }
          },
          onKeyDown(event) {
            if (!event.defaultPrevented && onDelete && (event.key === 'Delete' || event.key === 'Backspace')) {
              event.stopPropagation();
              deleteChip(event, onDelete);
              event.preventDefault();
            }
          },
        },
        deleteProps,
      )}
      type="button"
      iconButton
      control={slots?.deleteButton}
      disabled={disabled}
      disableRipple={disableRipple}
      aria-label={deleteProps?.['aria-label'] ?? deleteLabel ?? `Remove ${label as string}`}
      aria-disabled={disabled || undefined}
      data-md3-chip-delete=""
    >
      {createSlotElement(
        DeleteIcon,
        {
          ...mergeSlotProps<'span'>(
            { className: `${chipGlyph} ${chipClasses.deleteIcon}` },
            resolveSlotProps(slotProps?.deleteIcon, ownerState),
          ),
          'aria-hidden': true,
        },
        deleteIcon ?? (
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="m6 6 12 12M6 18 18 6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        ),
      )}
    </ChipControl>
  );
}
