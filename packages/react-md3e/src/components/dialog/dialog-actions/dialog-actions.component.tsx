import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { dialogActionsClasses } from './dialog-actions.classes';
import { dialogActions } from './dialog-actions.styles';
import type { DialogActionsProps } from './dialog-actions.types';

export function DialogActions({ children, stacked = false, slots, slotProps }: DialogActionsProps) {
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [dialogActions, dialogActionsClasses.root, stacked && dialogActionsClasses.stacked]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, { children, stacked }),
  );

  return createSlotElement(
    slots?.root ?? 'div',
    { ...rootProps, 'data-md3-dialog-actions': '', 'data-stacked': stacked },
    children,
  );
}

registerSlotComponent(DialogActions);
