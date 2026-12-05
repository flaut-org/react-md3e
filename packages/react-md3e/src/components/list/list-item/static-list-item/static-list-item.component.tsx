import { ListItemContent } from '../../../list-item-content/list-item-content.component';
import { getListItemLines } from '../../../list-item-content/get-list-item-lines.helper';
import { listItem } from '../list-item.styles';
import { listItemClasses } from '../list-item.classes';
import { mergeSlotProps } from '../../../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../../internal/slots/resolve-slot-props';
import { listItemContentSlotProps } from '../list-item-slots';
import type { ListItemOwnerState, StaticListItemProps } from '../list-item.types';

export function StaticListItem(props: StaticListItemProps) {
  const {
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
  } = props;
  const content = { primary, secondary, overline, children, leading, leadingKind, trailing, trailingKind, lines };
  const ownerState: ListItemOwnerState = {
    kind: 'static',
    value: undefined,
    lines: getListItemLines(content),
    divider,
    disabled: false,
    readOnly: false,
    disableRipple: false,
    selected: false,
    expanded: false,
  };
  const rootClassName = [
    listItem,
    listItemClasses.root,
    listItemClasses.static,
    listItemClasses[`lines${ownerState.lines}`],
    divider && listItemClasses.divider,
  ]
    .filter(Boolean)
    .join(' ');

  return createSlotElement(
    slots?.root ?? 'li',
    {
      ...mergeSlotProps<'li'>({ className: rootClassName }, resolveSlotProps(slotProps?.root, ownerState)),
      'data-md3-list-item': '',
      'data-divider': divider,
      'data-lines': ownerState.lines,
      'data-selectable': 'false',
    },
    <ListItemContent {...content} slots={slots} slotProps={listItemContentSlotProps(slotProps, ownerState)} />,
  );
}
