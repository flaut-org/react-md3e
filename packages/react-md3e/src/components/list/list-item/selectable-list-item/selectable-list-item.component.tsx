'use client';

import { createElement, useContext } from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { useRipple } from '../../../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../../internal/slots/merge-slot-refs';
import { createSlotElement, renderSlotElement } from '../../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../../../internal/slots/slots.types';
import { ListSelectionContext } from '../../contexts/list-selection.context';
import { ListItemContent } from '../../../list-item-content/list-item-content.component';
import { getListItemLines } from '../../../list-item-content/get-list-item-lines.helper';
import { listItem } from '../list-item.styles';
import { listItemClasses } from '../list-item.classes';
import { listControl } from './selectable-list-item.styles';
import { SelectionIndicator } from '../../../selection-indicator/selection-indicator.component';
import { listItemContentSlotProps } from '../list-item-slots';
import type { ListItemOwnerState, SelectableListItemProps } from '../list-item.types';

export function SelectableListItem({
  value,
  disabled = false,
  readOnly = false,
  disableRipple = false,
  textValue,
  primary,
  secondary,
  overline,
  children,
  leading,
  leadingKind,
  trailing,
  trailingKind,
  lines,
  divider = false,
  slots,
  slotProps,
}: SelectableListItemProps) {
  const group = useContext(ListSelectionContext);
  const isDisabled = disabled || Boolean(group?.disabled);
  const isReadOnly = readOnly || Boolean(group?.readOnly);
  const { ref: rippleRef, handlers } = useRipple(isDisabled || isReadOnly || disableRipple);
  const content = { primary, secondary, overline, children, leading, leadingKind, trailing, trailingKind, lines };
  const label = primary ?? children;
  const searchLabel = textValue ?? (typeof label === 'string' || typeof label === 'number' ? String(label) : undefined);

  if (!value.trim()) {
    throw new TypeError('A selectable ListItem requires a non-empty, stable value.');
  }

  if (!group) {
    throw new TypeError('A ListItem with value must be inside a single- or multiple-selection List.');
  }

  return (
    <Toggle
      {...handlers}
      value={value}
      disabled={isDisabled}
      onPressedChange={(_pressed, details) => {
        if (isReadOnly) {
          details.cancel();
        }
      }}
      className={`${listControl} ${listItemClasses.action}`}
      render={(controlProps, state) => {
        const ownerState: ListItemOwnerState = {
          kind: 'selectable',
          value,
          lines: getListItemLines(content),
          divider,
          disabled: isDisabled,
          readOnly: isReadOnly,
          disableRipple,
          selected: state.pressed,
          expanded: false,
        };
        const actionProps = resolveSlotProps(slotProps?.action, ownerState) as SlotProps<'button'> | undefined;
        const rippleProps = resolveSlotProps(slotProps?.ripple, ownerState);
        const attributes = mergeSlotProps<'button'>(controlProps, actionProps);
        const rootClassName = [
          listItem,
          listItemClasses.root,
          listItemClasses.selectable,
          listItemClasses[`lines${ownerState.lines}`],
          divider && listItemClasses.divider,
          isDisabled && listItemClasses.disabled,
          isReadOnly && listItemClasses.readOnly,
        ]
          .filter(Boolean)
          .join(' ');
        const control = renderSlotElement(
          createElement(
            slots?.action ?? 'button',
            undefined,
            createSlotElement(slots?.ripple ?? 'span', {
              ...mergeSlotProps<'span'>({ className: `${rippleSurface} ${listItemClasses.ripple}` }, rippleProps),
              'ref': mergeSlotRefs(rippleRef, rippleProps?.ref),
              'aria-hidden': true,
            }),
            <ListItemContent
              {...content}
              slots={slots}
              slotProps={listItemContentSlotProps(slotProps, ownerState)}
              controlPosition={group.controlPosition}
              indicator={
                <SelectionIndicator
                  variant={group.indicator}
                  checked={state.pressed}
                  disabled={isDisabled}
                  root={slots?.selectionIndicator}
                  rootProps={mergeSlotProps<'span'>(
                    { className: listItemClasses.selectionIndicator },
                    resolveSlotProps(slotProps?.selectionIndicator, ownerState),
                  )}
                />
              }
            />,
          ),
          {
            ...attributes,
            'ref': mergeSlotRefs(controlProps.ref, actionProps?.ref),
            'type': 'button',
            'role': 'option',
            'disabled': isDisabled,
            'aria-pressed': undefined,
            'aria-checked': undefined,
            'aria-selected': state.pressed,
            'aria-disabled': isDisabled || (readOnly && !group.readOnly) || undefined,
            'aria-readonly': undefined,
            'tabIndex': controlProps.tabIndex,
            'data-md3-list-item-control': '',
            'data-text-value': searchLabel,
          },
        );

        return createSlotElement(
          slots?.root ?? 'li',
          {
            ...mergeSlotProps<'li'>({ className: rootClassName }, resolveSlotProps(slotProps?.root, ownerState)),
            'role': 'presentation',
            'data-md3-list-item': '',
            'data-divider': divider,
            'data-selectable': 'true',
            'data-lines': ownerState.lines,
            'data-disabled': isDisabled,
            'data-readonly': isReadOnly,
          },
          control,
        );
      }}
    />
  );
}
