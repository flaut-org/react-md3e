import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { dividerClasses } from './divider.classes';
import { dividerRoot } from './divider.styles';
import type { DividerOwnerState, DividerProps } from './divider.types';

export function Divider({
  orientation = 'horizontal',
  variant = 'fullWidth',
  flexItem = false,
  decorative = false,
  slots,
  slotProps,
}: DividerProps) {
  const ownerState: DividerOwnerState = { orientation, variant, flexItem, decorative };
  const rootProps = mergeSlotProps<'hr'>(
    {
      className: [
        dividerRoot,
        dividerClasses.root,
        dividerClasses[orientation],
        dividerClasses[variant],
        flexItem && dividerClasses.flexItem,
        decorative && dividerClasses.decorative,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(slots?.root ?? 'hr', {
    ...rootProps,
    'role': decorative ? 'presentation' : 'separator',
    'aria-hidden': decorative || undefined,
    'aria-orientation': decorative ? undefined : orientation,
    'data-md3-divider': '',
    'data-orientation': orientation,
    'data-variant': variant,
    'data-flex-item': flexItem,
  });
}

registerSlotComponent(Divider, 'root');
