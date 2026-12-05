'use client';

import { createElement, useContext, useId } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { useListActionNavigation } from '../../../../internal/hooks/use-list-action-navigation.hook';
import { mergeSlotProps } from '../../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../../internal/slots/merge-slot-refs';
import { createSlotElement, renderSlotElement } from '../../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../../internal/slots/resolve-slot-props';
import { ListSelectionContext } from '../../contexts/list-selection.context';
import { ListItemContent } from '../../../list-item-content/list-item-content.component';
import { getListItemLines } from '../../../list-item-content/get-list-item-lines.helper';
import { listItem } from '../list-item.styles';
import { listItemClasses } from '../list-item.classes';
import { listItemContentSlotProps } from '../list-item-slots';
import { ActionListControl } from './action-list-control/action-list-control.component';
import {
  listActionRow,
  listActionSlot,
  listExpandIcon,
  listExpandPanel,
  listExpandContent,
} from './action-list-item.styles';
import type { ActionListItemProps, ExpandableListItemProps, ListItemOwnerState } from '../list-item.types';

export function ActionListItem({
  action,
  expansion,
  leadingAction,
  trailingAction,
  disabled = false,
  disableRipple = false,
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
}: ActionListItemProps | ExpandableListItemProps) {
  const group = useContext(ListSelectionContext);
  const generatedId = useId();
  const navigationRef = useListActionNavigation();
  const content = { primary, secondary, overline, children, leading, leadingKind, trailing, trailingKind, lines };
  const initialState: ListItemOwnerState = {
    kind: expansion ? 'expandable' : 'action',
    value: undefined,
    lines: getListItemLines(content),
    divider,
    disabled,
    readOnly: false,
    disableRipple,
    selected: false,
    expanded: false,
  };
  const rootClassName = [
    listItem,
    listItemClasses.root,
    listItemClasses.actionable,
    listItemClasses[`lines${initialState.lines}`],
    expansion && listItemClasses.expandable,
    divider && listItemClasses.divider,
    disabled && listItemClasses.disabled,
  ]
    .filter(Boolean)
    .join(' ');

  if (group) {
    throw new TypeError('Action and expandable ListItem rows require a List without selection.');
  }

  const renderRow = (ownerState: ListItemOwnerState, triggerId?: string, panelId?: string) => {
    const rowProps = resolveSlotProps(slotProps?.actionRow, ownerState);
    const indicator = expansion
      ? createSlotElement(
          slots?.expansionIndicator ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${listExpandIcon} ${listItemClasses.expansionIndicator}` },
              resolveSlotProps(slotProps?.expansionIndicator, ownerState),
            ),
            'aria-hidden': true,
            'data-md3-list-expand-icon': '',
          },
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="m7.41 8.59 4.59 4.58 4.59-4.58L18 10l-6 6-6-6z" />
          </svg>,
        )
      : undefined;

    return createSlotElement(
      slots?.actionRow ?? 'div',
      {
        ...mergeSlotProps<'div'>(
          { className: `${listActionRow} ${listItemClasses.actionRow} ${listItemClasses[`lines${ownerState.lines}`]}` },
          rowProps,
        ),
        'ref': mergeSlotRefs(navigationRef, rowProps?.ref),
        'data-md3-list-item-actions': '',
        'data-lines': ownerState.lines,
      },
      leadingAction != null &&
        createSlotElement(
          slots?.leadingAction ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${listActionSlot} ${listItemClasses.leadingAction}` },
              resolveSlotProps(slotProps?.leadingAction, ownerState),
            ),
            'data-action-position': 'start',
            'inert': disabled,
          },
          leadingAction,
        ),
      <ActionListControl
        action={expansion ? { id: triggerId } : action}
        expanding={Boolean(expansion)}
        controlsId={panelId}
        disabled={disabled}
        disableRipple={disableRipple}
        ownerState={ownerState}
        slots={slots}
        slotProps={slotProps}
      >
        <ListItemContent
          {...content}
          slots={slots}
          slotProps={listItemContentSlotProps(slotProps, ownerState)}
          indicator={indicator}
        />
      </ActionListControl>,
      trailingAction != null &&
        createSlotElement(
          slots?.secondaryAction ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${listActionSlot} ${listItemClasses.secondaryAction}` },
              resolveSlotProps(slotProps?.secondaryAction, ownerState),
            ),
            'data-action-position': 'end',
            'inert': disabled,
          },
          trailingAction,
        ),
    );
  };
  const rootAttributes = {
    'data-md3-list-item': '',
    'data-actionable': 'true',
    'data-divider': divider,
    'data-lines': initialState.lines,
    'data-disabled': disabled,
  } as const;

  if (expansion) {
    return (
      <Collapsible.Root
        open={expansion.open}
        defaultOpen={expansion.defaultOpen}
        disabled={disabled}
        onOpenChange={(open, details) => {
          const prevented = details.event.defaultPrevented;

          if (
            expansion.onOpenChange?.(open, details.event) === false ||
            (!prevented && details.event.defaultPrevented)
          ) {
            details.cancel();
          }
        }}
        render={(attributes, state) => {
          const ownerState = { ...initialState, expanded: state.open };
          const rootProps = mergeSlotProps<'li'>(
            { className: rootClassName },
            resolveSlotProps(slotProps?.root, ownerState),
          );
          const legacyPanelProps = expansion.panelProps ?? {};
          const panelSlotProps = resolveSlotProps(slotProps?.expansionPanel, ownerState);
          const panelProps = mergeSlotProps<'div'>(
            mergeSlotProps<'div'>(
              { className: `${listExpandPanel} ${listItemClasses.expansionPanel}` },
              legacyPanelProps,
            ),
            panelSlotProps,
          );
          const triggerId = `${rootProps.id ?? generatedId}-trigger`;
          const panelId = panelProps.id ?? `${rootProps.id ?? generatedId}-panel`;
          const panel = (
            <Collapsible.Panel
              {...panelProps}
              ref={mergeSlotRefs(legacyPanelProps.ref, panelSlotProps?.ref)}
              id={panelId}
              keepMounted={expansion.keepMounted}
              data-md3-list-expand-panel=""
              render={(panelAttributes, panelState) =>
                renderSlotElement(
                  createElement(slots?.expansionPanel ?? 'div', {
                    'inert': !panelState.open,
                    'aria-hidden': !panelState.open || undefined,
                  }),
                  panelAttributes,
                )
              }
            >
              {createSlotElement(
                slots?.expansionContent ?? 'div',
                mergeSlotProps<'div'>(
                  { className: `${listExpandContent} ${listItemClasses.expansionContent}` },
                  resolveSlotProps(slotProps?.expansionContent, ownerState),
                ),
                expansion.content,
              )}
            </Collapsible.Panel>
          );

          return renderSlotElement(
            createElement(
              slots?.root ?? 'li',
              {
                ...rootProps,
                ...rootAttributes,
                'data-expandable': 'true',
                'data-open': state.open ? '' : undefined,
                'data-closed': state.open ? undefined : '',
              },
              renderRow(ownerState, triggerId, panelId),
              panel,
            ),
            attributes,
          );
        }}
      />
    );
  }

  return createSlotElement(
    slots?.root ?? 'li',
    {
      ...mergeSlotProps<'li'>({ className: rootClassName }, resolveSlotProps(slotProps?.root, initialState)),
      ...rootAttributes,
    },
    renderRow(initialState),
  );
}
