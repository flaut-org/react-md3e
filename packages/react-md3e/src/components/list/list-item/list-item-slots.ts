import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import type { ListItemContentAdapterProps } from '../../list-item-content/list-item-content.types';
import type { ListItemOwnerState, ListItemSlotProps } from './list-item.types';

/** Resolve only the shared presentation parts; each row owns its interaction-specific slots. */
export function listItemContentSlotProps(
  slotProps: ListItemSlotProps | undefined,
  ownerState: ListItemOwnerState,
): ListItemContentAdapterProps['slotProps'] {
  return {
    leading: resolveSlotProps(slotProps?.leading, ownerState) ?? {},
    content: resolveSlotProps(slotProps?.content, ownerState) ?? {},
    primary: resolveSlotProps(slotProps?.primary, ownerState) ?? {},
    secondary: resolveSlotProps(slotProps?.secondary, ownerState) ?? {},
    overline: resolveSlotProps(slotProps?.overline, ownerState) ?? {},
    trailing: resolveSlotProps(slotProps?.trailing, ownerState) ?? {},
  };
}
