'use client';

import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { Sheet } from '../sheet/sheet.component';
import type { BottomSheetProps } from './bottom-sheet.types';

export function BottomSheet({ showDragHandle = true, ...props }: BottomSheetProps) {
  return <Sheet {...props} showDragHandle={showDragHandle} edge="bottom" />;
}

registerSlotComponent(BottomSheet, 'paper');
