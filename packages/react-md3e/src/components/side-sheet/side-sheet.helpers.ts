import type { SlotProps, SlotPropsValue } from '../../internal/slots/slots.types';
import type { SheetOwnerState, SheetSlotProps } from '../sheet/sheet.types';
import type { SideSheetOwnerState, SideSheetSlotProps } from './side-sheet.types';

type SideAnchor = SideSheetOwnerState['anchor'];
type NativePartProps = SlotProps<'div'> | SlotProps<'button'> | SlotProps<'span'> | SlotProps<'svg'>;

function sideSheetOwnerState(state: SheetOwnerState, anchor: SideAnchor): SideSheetOwnerState {
  return {
    open: state.open,
    variant: state.variant,
    anchor,
    keepMounted: state.keepMounted,
    disableEscapeKeyDown: state.disableEscapeKeyDown,
    disableSwipe: state.disableSwipe,
    showCloseButton: state.showCloseButton,
    closeText: state.closeText,
    header: state.header,
    actions: state.actions,
    children: state.children,
  };
}

function sideSheetSlotValue<Props>(
  value: SlotPropsValue<Props, SideSheetOwnerState>,
  anchor: SideAnchor,
): SlotPropsValue<Props, SheetOwnerState> {
  if (typeof value !== 'function') {
    return value;
  }

  const callback = value as (ownerState: SideSheetOwnerState) => Props;

  return (state) => callback(sideSheetOwnerState(state, anchor));
}

/** Keep static entries static; adapt each live callback once without exposing a provisional edge. */
export function sideSheetSlotProps(slotProps: SideSheetSlotProps, anchor: SideAnchor): SheetSlotProps {
  if (!slotProps) {
    throw new TypeError('SideSheet requires a non-empty aria-label or aria-labelledby in slotProps.paper.');
  }

  const mapped: SheetSlotProps = { paper: sideSheetSlotValue(slotProps.paper, anchor) };
  const keys = [
    'root',
    'docked',
    'portal',
    'backdrop',
    'viewport',
    'header',
    'headerContent',
    'closeButton',
    'closeIcon',
    'content',
    'actions',
    'trigger',
  ] as const;

  for (const key of keys) {
    const value = slotProps[key];

    if (value !== undefined) {
      Object.assign(mapped, { [key]: sideSheetSlotValue<NativePartProps>(value, anchor) });
    }
  }

  return mapped;
}
