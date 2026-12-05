import type { ElementType, MouseEventHandler, ReactNode } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps, SlotPropsValue } from '../../internal/slots/slots.types';
import type { ButtonOwnerState, ButtonSlotProps, ButtonSlots } from '../button/button.types';
import type { MenuOwnerState, MenuProps } from '../menu/menu.types';
import { splitButtonClasses } from './split-button.classes';
import type {
  SplitButtonMenuProps,
  SplitButtonOwnerState,
  SplitButtonPopupOwnerState,
  SplitButtonSlotProps,
  SplitButtonSlots,
} from './split-button.types';

function mergeButtons(first: SlotProps<'button'> | undefined, second: SlotProps<'button'> | undefined) {
  return {
    ...mergeSlotProps<'button'>(first ?? {}, second),
    ref: mergeSlotRefs(first?.ref, second?.ref),
  };
}

function mergeSpans(first: SlotProps<'span'> | undefined, second: SlotProps<'span'> | undefined) {
  return {
    ...mergeSlotProps<'span'>(first ?? {}, second),
    ref: mergeSlotRefs(first?.ref, second?.ref),
  };
}

function mergeDivs(first: SlotProps<'div'> | undefined, second: SlotProps<'div'> | undefined) {
  return {
    ...mergeSlotProps<'div'>(first ?? {}, second),
    ref: mergeSlotRefs(first?.ref, second?.ref),
  };
}

const menuOptionNames = [
  'variant',
  'density',
  'layout',
  'placement',
  'anchorEl',
  'offset',
  'collisionPadding',
  'positionMethod',
  'container',
  'keepMounted',
  'finalFocus',
  'modal',
  'loopFocus',
] as const;

interface SplitMenuOptions {
  readonly options: Pick<MenuProps, (typeof menuOptionNames)[number]>;
  readonly paper: SlotProps<'div'>;
  readonly slots: MenuProps['slots'];
  readonly slotProps: MenuProps['slotProps'];
}

interface ResolvedSplitButtonSlots {
  readonly root: SlotProps<'div'> | undefined;
  readonly primary: SlotProps<'button'>;
  readonly trailing: SlotProps<'button'>;
  readonly icon: SlotProps<'svg'> | undefined;
  readonly actionDisabled: boolean;
  readonly trailingDisabled: boolean;
  readonly href: string | undefined;
  readonly loadingIndicator: ReactNode;
  readonly primarySlots: ButtonSlots;
  readonly primaryProps: ButtonSlotProps;
  readonly menuOptions: SplitMenuOptions['options'];
  readonly menuSlots: NonNullable<MenuProps['slots']>;
  readonly menuSlotProps: NonNullable<MenuProps['slotProps']>;
}

/** Legacy native menuProps still decorate the popup, while its logical Menu options stay own props. */
export function splitMenuOptions(legacy: SplitButtonMenuProps | undefined): SplitMenuOptions {
  const { slots, slotProps, ...rest } = legacy ?? {};
  const options: Pick<MenuProps, (typeof menuOptionNames)[number]> = {};
  const paper: SlotProps<'div'> = {};
  const names = new Set<string>(menuOptionNames);

  for (const key of Object.keys(rest)) {
    const value = rest[key as keyof typeof rest];

    Object.assign(names.has(key) ? options : paper, { [key]: value });
  }

  return { options, paper, slots, slotProps };
}

function popupReplacement(slots: readonly (ElementType | undefined)[]) {
  const configured = slots.filter((slot) => slot !== undefined);
  const selected = configured[0];

  if (configured.some((slot) => slot !== selected)) {
    throw new TypeError('SplitButton paper and list share one popup; use one replacement or the same component.');
  }

  return selected;
}

function mergePopupPart(
  legacy: SlotPropsValue<SlotProps<'div'>, MenuOwnerState> | undefined,
  selected: SlotPropsValue<SlotProps<'div'>, SplitButtonPopupOwnerState> | undefined,
  ownerState: SplitButtonOwnerState,
) {
  if (typeof legacy === 'function' || typeof selected === 'function') {
    return (menuState: MenuOwnerState) =>
      mergeDivs(
        resolveSlotProps(legacy, menuState),
        resolveSlotProps(selected, { ...ownerState, open: menuState.open, menuState }),
      );
  }

  return mergeDivs(legacy, selected);
}

function mergeLegacyPopupParts(
  first: SlotPropsValue<SlotProps<'div'>, MenuOwnerState> | undefined,
  second: SlotPropsValue<SlotProps<'div'>, MenuOwnerState> | undefined,
) {
  if (typeof first === 'function' || typeof second === 'function') {
    return (state: MenuOwnerState) => mergeDivs(resolveSlotProps(first, state), resolveSlotProps(second, state));
  }

  return mergeDivs(first, second);
}

/** Native static input stays static, retaining the passive composition's RSC serialization boundary. */
export function resolveSplitButtonSlots(
  slots: SplitButtonSlots | undefined,
  slotProps: SplitButtonSlotProps | undefined,
  ownerState: SplitButtonOwnerState,
): ResolvedSplitButtonSlots {
  const { buttonProps, menuButtonProps, menuProps } = ownerState;
  const {
    disabled: actionDisabled,
    loadingIndicator,
    href,
    slots: actionSlots,
    slotProps: actionProps,
    ...legacyButton
  } = buttonProps ?? {};
  const root = resolveSlotProps(slotProps?.root, ownerState);
  const button = resolveSlotProps(slotProps?.button, ownerState);
  const menuButton = resolveSlotProps(slotProps?.menuButton, ownerState);
  const icon = resolveSlotProps(slotProps?.icon, ownerState);
  const startIcon = ownerState.startIcon == null ? undefined : resolveSlotProps(slotProps?.startIcon, ownerState);
  const label = resolveSlotProps(slotProps?.label, ownerState);
  const indicator = ownerState.loading ? resolveSlotProps(slotProps?.loadingIndicator, ownerState) : undefined;
  const unavailable = ownerState.disabled || ownerState.loading;
  const actionState: ButtonOwnerState = {
    variant: ownerState.variant,
    size: ownerState.size,
    shape: 'round',
    selected: undefined,
    disabled: unavailable || Boolean(actionDisabled),
    loading: ownerState.loading,
    fullWidth: false,
    disableRipple: ownerState.disableRipple,
  };
  const primary = mergeButtons(mergeButtons(legacyButton, resolveSlotProps(actionProps?.root, actionState)), button);
  const trailing = mergeButtons(menuButtonProps, menuButton);
  const primarySlots: ButtonSlots = {
    ...(actionSlots?.root ? { root: actionSlots.root } : {}),
    ...(actionSlots?.startIcon ? { startIcon: actionSlots.startIcon } : {}),
    ...(actionSlots?.label ? { label: actionSlots.label } : {}),
    ...(actionSlots?.loadingIndicator ? { loadingIndicator: actionSlots.loadingIndicator } : {}),
    ...(slots?.button ? { root: slots.button } : {}),
    ...(slots?.startIcon ? { startIcon: slots.startIcon } : {}),
    ...(slots?.label ? { label: slots.label } : {}),
    ...(slots?.loadingIndicator ? { loadingIndicator: slots.loadingIndicator } : {}),
  };
  const primaryProps: ButtonSlotProps = {
    root: primary,
    startIcon: mergeSpans(
      { className: splitButtonClasses.startIcon },
      mergeSpans(
        ownerState.startIcon == null ? undefined : resolveSlotProps(actionProps?.startIcon, actionState),
        startIcon,
      ),
    ),
    label: mergeSpans(
      { className: splitButtonClasses.label },
      mergeSpans(resolveSlotProps(actionProps?.label, actionState), label),
    ),
    loadingIndicator: mergeSpans(
      { className: splitButtonClasses.loadingIndicator },
      mergeSpans(
        ownerState.loading ? resolveSlotProps(actionProps?.loadingIndicator, actionState) : undefined,
        indicator,
      ),
    ),
  };
  const legacyMenu = splitMenuOptions(menuProps);
  const selectedPaper = popupReplacement([slots?.paper, slots?.list]);
  const legacyPaper =
    selectedPaper === undefined ? popupReplacement([legacyMenu.slots?.paper, legacyMenu.slots?.list]) : undefined;
  const paperReplacement = selectedPaper ?? legacyPaper;
  const Portal = slots?.portal ?? legacyMenu.slots?.root;
  const Backdrop = slots?.backdrop ?? legacyMenu.slots?.backdrop;
  const Positioner = slots?.positioner ?? legacyMenu.slots?.positioner;
  const menuSlots: NonNullable<MenuProps['slots']> = {
    ...(Portal ? { root: Portal } : {}),
    ...(Backdrop ? { backdrop: Backdrop } : {}),
    ...(Positioner ? { positioner: Positioner } : {}),
    ...(paperReplacement ? { paper: paperReplacement } : {}),
  };
  const legacyPaperProps = mergeLegacyPopupParts(
    mergeLegacyPopupParts(
      { className: `${splitButtonClasses.paper} ${splitButtonClasses.list}` },
      mergeLegacyPopupParts(legacyMenu.paper, legacyMenu.slotProps?.paper),
    ),
    legacyMenu.slotProps?.list,
  );
  const popupProps = mergePopupPart(
    mergePopupPart(legacyPaperProps, slotProps?.paper, ownerState),
    slotProps?.list,
    ownerState,
  );
  const menuSlotProps: NonNullable<MenuProps['slotProps']> = {
    root: mergePopupPart(
      mergeLegacyPopupParts({ className: splitButtonClasses.portal }, legacyMenu.slotProps?.root),
      slotProps?.portal,
      ownerState,
    ),
    positioner: mergePopupPart(
      mergeLegacyPopupParts({ className: splitButtonClasses.positioner }, legacyMenu.slotProps?.positioner),
      slotProps?.positioner,
      ownerState,
    ),
    paper: popupProps,
    ...(Backdrop || slotProps?.backdrop || legacyMenu.slotProps?.backdrop
      ? {
          backdrop: mergePopupPart(
            mergeLegacyPopupParts({ className: splitButtonClasses.backdrop }, legacyMenu.slotProps?.backdrop),
            slotProps?.backdrop,
            ownerState,
          ),
        }
      : {}),
  };
  const legacyTrigger = legacyMenu.slotProps?.trigger;
  const trigger = (native: SlotProps<'button'> | undefined) => ({
    ...native,
    'id': menuButton?.id ?? native?.id ?? menuButtonProps?.id,
    'dir': root?.dir ?? native?.dir,
    'type': 'button' as const,
    'aria-label': ownerState.menuButtonLabel,
    'aria-labelledby': undefined,
  });

  // The ID must reach Menu before its primitive registers the toggle, rather than only its leaf Button.
  const triggerProps =
    typeof legacyTrigger === 'function'
      ? (state: MenuOwnerState) => trigger(legacyTrigger(state))
      : trigger(legacyTrigger);

  return {
    root,
    primary,
    trailing,
    icon,
    actionDisabled: unavailable || Boolean(actionDisabled) || Boolean(primary.disabled),
    trailingDisabled: unavailable || Boolean(menuButtonProps?.disabled) || Boolean(trailing.disabled),
    href,
    loadingIndicator,
    primarySlots,
    primaryProps,
    menuOptions: legacyMenu.options,
    menuSlots,
    menuSlotProps: { ...menuSlotProps, trigger: triggerProps },
  };
}

/** Keep native consumer cancellation before the group's semantic primary action. */
export function splitButtonPrimaryClick(
  native: MouseEventHandler<HTMLButtonElement> | undefined,
  action: MouseEventHandler<HTMLButtonElement> | undefined,
): MouseEventHandler<HTMLButtonElement> | undefined {
  if (!action) {
    return native;
  }

  return (event) => {
    native?.(event);

    if (!event.defaultPrevented) {
      action(event);
    }
  };
}
