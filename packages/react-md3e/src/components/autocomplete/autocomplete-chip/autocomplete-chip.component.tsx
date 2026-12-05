'use client';

import { Combobox } from '@base-ui/react/combobox';
import { createElement } from 'react';
import type { ElementType } from 'react';
import { renderSlotElement } from '../../../internal/slots/render-slot-element';
import { Chip } from '../../chip/chip.component';
import type { AutocompleteChipSlotProps } from '../autocomplete.types';
import { autocompleteClasses } from '../autocomplete.classes';

export function AutocompleteChip({
  label,
  readOnly,
  removeText,
  component,
  slotProps,
}: {
  readonly label: string;
  readonly readOnly: boolean;
  readonly removeText: string;
  readonly component: ElementType | undefined;
  readonly slotProps: AutocompleteChipSlotProps | undefined;
}) {
  const {
    variant,
    shape,
    icon,
    avatar,
    trailingIcon,
    deleteIcon,
    deleteLabel,
    disableRipple,
    dragged,
    onDelete,
    slotProps: chipSlotProps,
    ...nativeProps
  } = slotProps ?? {};

  return (
    <Combobox.Chip
      {...nativeProps}
      className={[autocompleteClasses.chip, nativeProps.className].filter(Boolean).join(' ')}
      aria-label={nativeProps['aria-label'] ?? label}
      tabIndex={-1}
      render={(props, state) =>
        renderSlotElement(
          createElement(component ?? Chip, {
            kind: 'input',
            label,
            disabled: state.disabled,
            readOnly,
            removable: !readOnly,
            deleteLabel: deleteLabel ?? `${removeText} ${label}`,
            ...(variant !== undefined && { variant }),
            ...(shape !== undefined && { shape }),
            ...(icon !== undefined && { icon }),
            ...(avatar !== undefined && { avatar }),
            ...(trailingIcon !== undefined && { trailingIcon }),
            ...(deleteIcon !== undefined && { deleteIcon }),
            ...(disableRipple !== undefined && { disableRipple }),
            ...(dragged !== undefined && { dragged }),
            ...(onDelete !== undefined && { onDelete }),
            slots: { deleteButton: Combobox.ChipRemove },
            ...(chipSlotProps !== undefined && { slotProps: chipSlotProps }),
          }),
          { ...props, 'aria-disabled': state.disabled || undefined, 'aria-readonly': undefined },
        )
      }
    />
  );
}
