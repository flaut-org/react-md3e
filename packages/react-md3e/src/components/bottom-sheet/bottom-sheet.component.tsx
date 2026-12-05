'use client';

import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { Sheet } from '../sheet/sheet.component';
import { bottomSheetClasses } from './bottom-sheet.classes';
import { bottomSheetSkin } from './bottom-sheet.styles';
import type { BottomSheetProps } from './bottom-sheet.types';

const classNames = {
  ...bottomSheetClasses,
  portal: `${bottomSheetClasses.portal} ${bottomSheetSkin}`,
  backdrop: `${bottomSheetClasses.backdrop} ${bottomSheetSkin}`,
  viewport: `${bottomSheetClasses.viewport} ${bottomSheetSkin}`,
  paper: `${bottomSheetClasses.paper} ${bottomSheetSkin}`,
  dragHandle: `${bottomSheetClasses.dragHandle} ${bottomSheetSkin}`,
  dragHandleIndicator: `${bottomSheetClasses.dragHandleIndicator} ${bottomSheetSkin}`,
  header: `${bottomSheetClasses.header} ${bottomSheetSkin}`,
  content: `${bottomSheetClasses.content} ${bottomSheetSkin}`,
  actions: `${bottomSheetClasses.actions} ${bottomSheetSkin}`,
};

export function BottomSheet({ showDragHandle = true, ...props }: BottomSheetProps) {
  return <Sheet {...props} showDragHandle={showDragHandle} edge="bottom" classNames={classNames} />;
}

registerSlotComponent(BottomSheet, 'paper');
