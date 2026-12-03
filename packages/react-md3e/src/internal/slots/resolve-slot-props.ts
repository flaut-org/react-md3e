import type { SlotPropsValue } from './slots.types';

/** Resolve MUI-style owner-state callbacks without hooks or passing ownerState to native DOM. */
export function resolveSlotProps<Props, OwnerState>(
  value: SlotPropsValue<Props, OwnerState> | undefined,
  ownerState: OwnerState,
): Props | undefined {
  if (typeof value === 'function') {
    return (value as (state: OwnerState) => Props)(ownerState);
  }

  return value;
}
