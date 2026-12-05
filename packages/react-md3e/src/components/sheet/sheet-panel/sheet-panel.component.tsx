'use client';

import { createElement } from 'react';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, slotRender } from '../../../internal/slots/render-slot-element';
import {
  sheetPopup,
  sheetHandle,
  sheetHandleIndicator,
  sheetHeader,
  sheetHeaderContent,
  sheetContent,
  sheetActions,
} from '../sheet.styles';
import { renderSheetCloseButton } from './sheet-panel.helpers';
import type {
  SheetClassNames,
  SheetFocusTarget,
  SheetOwnerState,
  SheetResolvedSlotProps,
  SheetSlots,
} from '../sheet.types';

interface SheetPanelProps {
  readonly ownerState: SheetOwnerState;
  readonly slots?: SheetSlots | undefined;
  readonly slotProps: SheetResolvedSlotProps;
  readonly direction?: string | undefined;
  readonly initialFocus?: SheetFocusTarget | undefined;
  readonly finalFocus?: SheetFocusTarget | undefined;
  readonly classNames?: SheetClassNames | undefined;
}

export function SheetPanel({
  ownerState,
  slots,
  slotProps,
  direction,
  initialFocus,
  finalFocus,
  classNames,
}: SheetPanelProps) {
  const { edge, variant, header, actions, children, showCloseButton, showDragHandle, closeText, disableSwipe } =
    ownerState;
  const modal = variant === 'modal';
  const edgeClassName = edge === 'bottom' ? '' : (classNames?.[edge] ?? '');

  return (
    <BaseDrawer.Popup
      {...mergeSlotProps<'div'>(
        { className: `${sheetPopup} ${classNames?.paper ?? ''} ${classNames?.[variant] ?? ''} ${edgeClassName}` },
        slotProps.paper,
      )}
      role={modal ? 'dialog' : 'complementary'}
      aria-modal={modal || undefined}
      initialFocus={initialFocus ?? modal}
      finalFocus={finalFocus ?? modal}
      dir={direction}
      data-md3-sheet=""
      data-edge={edge}
      data-variant={variant}
      data-base-ui-swipe-ignore={disableSwipe || !modal ? '' : undefined}
      render={slotRender(slots?.paper ? createElement(slots.paper) : undefined)}
    >
      {showDragHandle &&
        createSlotElement(
          slots?.dragHandle ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: `${sheetHandle} ${classNames?.dragHandle ?? ''}` },
              slotProps.dragHandle,
            ),
            'aria-hidden': true,
            'data-md3-sheet-handle': '',
            'tabIndex': slotProps.dragHandle?.tabIndex === undefined && !slots?.dragHandle ? undefined : -1,
          },
          createSlotElement(slots?.dragHandleIndicator ?? 'span', {
            ...mergeSlotProps<'span'>(
              { className: `${sheetHandleIndicator} ${classNames?.dragHandleIndicator ?? ''}` },
              slotProps.dragHandleIndicator,
            ),
            tabIndex:
              slotProps.dragHandleIndicator?.tabIndex === undefined && !slots?.dragHandleIndicator ? undefined : -1,
          }),
        )}
      {(header != null || showCloseButton) &&
        createSlotElement(
          slots?.header ?? 'div',
          mergeSlotProps<'div'>({ className: `${sheetHeader} ${classNames?.header ?? ''}` }, slotProps.header),
          createSlotElement(
            slots?.headerContent ?? 'div',
            mergeSlotProps<'div'>(
              { className: `${sheetHeaderContent} ${classNames?.headerContent ?? ''}` },
              slotProps.headerContent,
            ),
            header,
          ),
          showCloseButton && renderSheetCloseButton(slots, slotProps, closeText, classNames),
        )}
      <BaseDrawer.Content
        {...mergeSlotProps<'div'>({ className: `${sheetContent} ${classNames?.content ?? ''}` }, slotProps.content)}
        data-md3-sheet-content=""
        render={slotRender(slots?.content ? createElement(slots.content) : undefined)}
      >
        {children}
      </BaseDrawer.Content>
      {actions != null &&
        createSlotElement(
          slots?.actions ?? 'div',
          mergeSlotProps<'div'>({ className: `${sheetActions} ${classNames?.actions ?? ''}` }, slotProps.actions),
          actions,
        )}
    </BaseDrawer.Popup>
  );
}
