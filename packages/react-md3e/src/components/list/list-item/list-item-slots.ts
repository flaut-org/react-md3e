import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import type { ListItemContentAdapterProps } from '../../list-item-content/list-item-content.types';
import { listItemClasses } from './list-item.classes';
import type { ListItemOwnerState, ListItemSlotProps } from './list-item.types';

/** Resolve only the shared presentation parts; each row owns its interaction-specific slots. */
export function listItemContentSlotProps(
  slotProps: ListItemSlotProps | undefined,
  ownerState: ListItemOwnerState,
): ListItemContentAdapterProps['slotProps'] {
  return {
    leading: mergeSlotProps<'span'>(
      { className: listItemClasses.leading },
      resolveSlotProps(slotProps?.leading, ownerState),
    ),
    content: mergeSlotProps<'span'>(
      { className: listItemClasses.content },
      resolveSlotProps(slotProps?.content, ownerState),
    ),
    primary: mergeSlotProps<'span'>(
      { className: listItemClasses.primary },
      resolveSlotProps(slotProps?.primary, ownerState),
    ),
    secondary: mergeSlotProps<'span'>(
      { className: listItemClasses.secondary },
      resolveSlotProps(slotProps?.secondary, ownerState),
    ),
    overline: mergeSlotProps<'span'>(
      { className: listItemClasses.overline },
      resolveSlotProps(slotProps?.overline, ownerState),
    ),
    trailing: mergeSlotProps<'span'>(
      { className: listItemClasses.trailing },
      resolveSlotProps(slotProps?.trailing, ownerState),
    ),
  };
}
