import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../internal/slots/slots.types';
import type {
  SheetCloseReason,
  SheetEdge,
  SheetOwnerState,
  SheetResolvedSlotProps,
  SheetSlotProps,
  SheetSlots,
} from './sheet.types';

export function sheetCloseReason(reason: string): SheetCloseReason {
  switch (reason) {
    case 'escape-key':
    case 'close-watcher':
      return 'escapeKeyDown';
    case 'outside-press':
      return 'backdropClick';
    case 'close-press':
      return 'closeButtonClick';
    case 'swipe':
      return 'swipe';
    case 'focus-out':
      return 'focusOut';
    default:
      return 'programmatic';
  }
}

/** Every configured part resolves once, before its native props are handed to Base UI. */
export function resolveSheetSlotProps(slotProps: SheetSlotProps, ownerState: SheetOwnerState): SheetResolvedSlotProps {
  const paper = resolveSlotProps(slotProps?.paper, ownerState);

  if (!paper || (!paper['aria-label']?.trim() && !paper['aria-labelledby']?.trim())) {
    throw new TypeError('Sheet requires a non-empty aria-label or aria-labelledby in slotProps.paper.');
  }

  return {
    root: resolveSlotProps(slotProps?.root, ownerState),
    docked: resolveSlotProps(slotProps?.docked, ownerState),
    portal: resolveSlotProps(slotProps?.portal, ownerState),
    backdrop: resolveSlotProps(slotProps?.backdrop, ownerState),
    viewport: resolveSlotProps(slotProps?.viewport, ownerState),
    paper,
    dragHandle: resolveSlotProps(slotProps?.dragHandle, ownerState),
    dragHandleIndicator: resolveSlotProps(slotProps?.dragHandleIndicator, ownerState),
    header: resolveSlotProps(slotProps?.header, ownerState),
    headerContent: resolveSlotProps(slotProps?.headerContent, ownerState),
    closeButton: resolveSlotProps(slotProps?.closeButton, ownerState),
    closeIcon: resolveSlotProps(slotProps?.closeIcon, ownerState),
    content: resolveSlotProps(slotProps?.content, ownerState),
    actions: resolveSlotProps(slotProps?.actions, ownerState),
    trigger: resolveSlotProps(slotProps?.trigger, ownerState),
  };
}

/** Modal root/portal and standard root/docked are aliases of one existing native node. */
export function sheetRootSlot(slots: SheetSlots | undefined, modal: boolean) {
  const root = slots?.root;
  const alias = modal ? slots?.portal : slots?.docked;

  if (root && alias && root !== alias) {
    throw new TypeError(`Sheet root and ${modal ? 'portal' : 'docked'} slots must select the same component.`);
  }

  return alias ?? root;
}

export function mergeSheetRootProps(
  root: SlotProps<'div'> | undefined,
  alias: SlotProps<'div'> | undefined,
): SlotProps<'div'> {
  return {
    ...mergeSlotProps<'div'>(root ?? {}, alias),
    ref: mergeSlotRefs(root?.ref, alias?.ref),
  };
}

/** Resolve logical placement after native callbacks, so direction, panel and swipe share one edge. */
export function resolveSheetLayout(
  resolved: SheetResolvedSlotProps,
  ownerState: SheetOwnerState,
  options: {
    readonly logicalAnchor?: 'start' | 'end' | undefined;
    readonly dir?: string | undefined;
    readonly inheritedDirection?: string | undefined;
  } = {},
) {
  const modal = ownerState.variant === 'modal';
  const rootNativeProps = mergeSheetRootProps(resolved.root, modal ? resolved.portal : resolved.docked);
  const portalNativeProps = modal ? rootNativeProps : resolved.portal;
  const direction =
    resolved.paper.dir ??
    resolved.viewport?.dir ??
    portalNativeProps?.dir ??
    rootNativeProps.dir ??
    resolved.trigger?.dir ??
    options.dir ??
    options.inheritedDirection;
  let edge: SheetEdge = ownerState.edge;

  if (options.logicalAnchor) {
    edge = (options.logicalAnchor === 'end') !== (direction === 'rtl') ? 'right' : 'left';
  }

  return {
    rootNativeProps,
    portalNativeProps,
    direction,
    ownerState: edge === ownerState.edge ? ownerState : { ...ownerState, edge },
  };
}
