'use client';

import { useInheritedDirection } from '../../internal/hooks/use-inherited-direction.hook';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { Sheet } from '../sheet/sheet.component';
import { sideSheetClasses } from './side-sheet.classes';
import { sideSheetSlotProps } from './side-sheet.helpers';
import { sideSheetSkin } from './side-sheet.styles';
import type { SideSheetProps } from './side-sheet.types';

const classNames = {
  ...sideSheetClasses,
  portal: `${sideSheetClasses.portal} ${sideSheetSkin}`,
  backdrop: `${sideSheetClasses.backdrop} ${sideSheetSkin}`,
  viewport: `${sideSheetClasses.viewport} ${sideSheetSkin}`,
  paper: `${sideSheetClasses.paper} ${sideSheetSkin}`,
  header: `${sideSheetClasses.header} ${sideSheetSkin}`,
  content: `${sideSheetClasses.content} ${sideSheetSkin}`,
  actions: `${sideSheetClasses.actions} ${sideSheetSkin}`,
  dragHandle: '',
  dragHandleIndicator: '',
};

export function SideSheet({ anchor = 'end', slotProps, ...props }: SideSheetProps) {
  const { anchorRef, direction } = useInheritedDirection();
  const edge = (anchor === 'end') !== (direction === 'rtl') ? 'right' : 'left';

  return (
    <>
      <span hidden ref={anchorRef} />
      <Sheet
        {...props}
        edge={edge}
        logicalAnchor={anchor}
        dir={direction}
        slotProps={sideSheetSlotProps(slotProps, anchor)}
        classNames={classNames}
      />
    </>
  );
}

registerSlotComponent(SideSheet, 'paper');
