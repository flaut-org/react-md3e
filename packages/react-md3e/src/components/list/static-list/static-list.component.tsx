import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { listClasses } from '../list.classes';
import { listRoot } from '../list.styles';
import type { ListOwnerState, ReadOnlyListProps } from '../list.types';

export function StaticList(props: ReadOnlyListProps) {
  const { selectionMode = 'none', variant = 'segmented', disablePadding = false, children, slots, slotProps } = props;
  const ownerState: ListOwnerState = {
    variant,
    disablePadding,
    selectionMode,
    disabled: false,
    readOnly: false,
    controlPosition: 'end',
    selectionIndicator: undefined,
  };
  const rootProps = mergeSlotProps<'ul'>(
    {
      className: [
        listRoot,
        listClasses.root,
        listClasses[variant],
        listClasses.selectionNone,
        disablePadding && listClasses.disablePadding,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(
    slots?.root ?? 'ul',
    {
      ...rootProps,
      'data-md3-list': '',
      'data-variant': variant,
      'data-selection-mode': selectionMode,
      'data-disable-padding': disablePadding,
    },
    children,
  );
}
