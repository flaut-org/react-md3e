import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { NavigationResolvedSlotProps, NavigationSlotProps } from './navigation.types';

/** Passive family owners resolve callbacks once; the shared native layout consumes only static props. */
export function resolveNavigationSlotProps<OwnerState>(
  slotProps: NavigationSlotProps<OwnerState>,
  ownerState: OwnerState,
  parts: {
    readonly modal: boolean;
    readonly header: boolean;
    readonly footer: boolean;
    readonly trigger: boolean;
  },
): NavigationResolvedSlotProps {
  return {
    root: resolveSlotProps(slotProps?.root, ownerState),
    header: parts.header ? resolveSlotProps(slotProps?.header, ownerState) : undefined,
    items: resolveSlotProps(slotProps?.items, ownerState),
    footer: parts.footer ? resolveSlotProps(slotProps?.footer, ownerState) : undefined,
    portal: parts.modal ? resolveSlotProps(slotProps?.portal, ownerState) : undefined,
    backdrop: parts.modal ? resolveSlotProps(slotProps?.backdrop, ownerState) : undefined,
    viewport: parts.modal ? resolveSlotProps(slotProps?.viewport, ownerState) : undefined,
    paper: parts.modal ? resolveSlotProps(slotProps?.paper, ownerState) : undefined,
    content: parts.modal ? resolveSlotProps(slotProps?.content, ownerState) : undefined,
    trigger: parts.modal && parts.trigger ? resolveSlotProps(slotProps?.trigger, ownerState) : undefined,
  };
}

/** Native descendants override their native ancestors; callbacks have already resolved at this point. */
export function navigationPanelDirection(
  rootDirection: string | undefined,
  slotProps: NavigationResolvedSlotProps | undefined,
  inheritedDirection: string | undefined,
) {
  return (
    rootDirection ??
    slotProps?.content?.dir ??
    slotProps?.paper?.dir ??
    slotProps?.viewport?.dir ??
    slotProps?.portal?.dir ??
    inheritedDirection
  );
}
