'use client';

import { useMemo } from 'react';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { useListEntryFocus } from '../../../internal/hooks/use-list-entry-focus.hook';
import { useListTypeahead } from '../../../internal/hooks/use-list-typeahead.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement, slotRender } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { ListSelectionContext } from '../contexts/list-selection.context';
import { listClasses } from '../list.classes';
import { listRoot } from '../list.styles';
import type { ListOwnerState, SelectableListProps } from '../list.types';

const toValues = (selection: string | readonly string[] | null | undefined) =>
  typeof selection === 'string' ? [selection] : (selection ?? []);

export function SelectableList({
  variant = 'segmented',
  disablePadding = false,
  disabled = false,
  readOnly = false,
  controlPosition = 'end',
  selectionIndicator,
  children,
  slots,
  slotProps,
  ...props
}: SelectableListProps) {
  const { selectionMode, value, defaultValue, onValueChange } = props;
  const multiple = selectionMode === 'multiple';
  const indicator = selectionIndicator ?? (multiple ? 'checkbox' : 'radio');
  const ownerState: ListOwnerState = {
    variant,
    disablePadding,
    selectionMode,
    disabled,
    readOnly,
    controlPosition,
    selectionIndicator: indicator,
  };
  const resolvedRootProps = resolveSlotProps(slotProps?.root, ownerState);
  const typeahead = useListTypeahead();
  const { ref: entryRef, onFocus: handleFocus, onBlur: handleBlur } = useListEntryFocus(undefined);
  const { ref: rootRef, ...rootProps } = mergeSlotProps<'ul'>(
    {
      className: [
        listRoot,
        listClasses.root,
        listClasses[variant],
        multiple ? listClasses.selectionMultiple : listClasses.selectionSingle,
        disablePadding && listClasses.disablePadding,
        disabled && listClasses.disabled,
        readOnly && listClasses.readOnly,
        controlPosition === 'start' ? listClasses.controlStart : listClasses.controlEnd,
        indicator === 'radio' && listClasses.indicatorRadio,
        indicator === 'checkbox' && listClasses.indicatorCheckbox,
        indicator === 'checkmark' && listClasses.indicatorCheckmark,
      ]
        .filter(Boolean)
        .join(' '),
      onKeyDown: typeahead,
      onFocus: handleFocus,
      onBlur: handleBlur,
    },
    resolvedRootProps,
  );
  const config = useMemo(
    () => ({ disabled, readOnly, controlPosition, indicator }),
    [disabled, readOnly, controlPosition, indicator],
  );
  const selected = value === undefined ? undefined : toValues(value);
  const initial = toValues(defaultValue);
  const handleValueChange = (next: string[], details: ToggleGroup.ChangeEventDetails) => {
    if (readOnly || (!multiple && next.length === 0)) {
      details.cancel();
    } else if (selectionMode === 'multiple') {
      onValueChange?.(next);
    } else if (next[0] !== undefined) {
      onValueChange?.(next[0]);
    }
  };

  if (!resolvedRootProps?.['aria-label']?.trim() && !resolvedRootProps?.['aria-labelledby']?.trim()) {
    throw new TypeError('A selectable List requires a non-empty aria-label or aria-labelledby in slotProps.root.');
  }

  const root = createSlotElement(slots?.root ?? 'ul', {
    ...rootProps,
    'ref': mergeSlotRefs(entryRef, rootRef),
    'role': 'listbox',
    'aria-disabled': disabled || undefined,
    'aria-orientation': 'vertical',
    'aria-multiselectable': multiple || undefined,
    'aria-readonly': readOnly || undefined,
    'data-md3-list': '',
    'data-variant': variant,
    'data-selection-mode': selectionMode,
    'data-disable-padding': disablePadding,
  });

  return (
    <ListSelectionContext value={config}>
      <ToggleGroup
        render={slotRender(root)}
        value={selected}
        defaultValue={initial}
        onValueChange={handleValueChange}
        disabled={disabled}
        multiple={multiple}
        orientation="vertical"
        role="listbox"
        aria-disabled={disabled || undefined}
        aria-orientation="vertical"
        aria-multiselectable={multiple || undefined}
        aria-readonly={readOnly || undefined}
      >
        {children}
      </ToggleGroup>
    </ListSelectionContext>
  );
}
