import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { dialogContentClasses } from './dialog-content.classes';
import { dialogContent } from './dialog-content.styles';
import type { DialogContentProps } from './dialog-content.types';

export function DialogContent({ children, dividers = false, slots, slotProps }: DialogContentProps) {
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [dialogContent, dialogContentClasses.root, dividers ? dialogContentClasses.dividers : undefined]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, { children, dividers }),
  );

  return createSlotElement(
    slots?.root ?? 'div',
    { ...rootProps, 'data-md3-dialog-content': '', 'data-dividers': dividers },
    children,
  );
}

registerSlotComponent(DialogContent);
