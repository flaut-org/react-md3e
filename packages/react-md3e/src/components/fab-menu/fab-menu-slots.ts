import type { ElementType } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../internal/slots/slots.types';
import type { MenuOwnerState, MenuProps } from '../menu/menu.types';
import { fabMenuClasses } from './fab-menu.classes';
import { fabMenuItemClasses } from './fab-menu-item/fab-menu-item.classes';
import { fabMenuPositioner } from './fab-menu.styles';
import type {
  FabMenuButtonProps,
  FabMenuOwnerState,
  FabMenuPopupProps,
  FabMenuSlotProps,
  FabMenuSlots,
} from './fab-menu.types';

interface ResolvedFabMenuSlots {
  readonly root: SlotProps<'div'> | undefined;
  readonly fab: FabMenuButtonProps | undefined;
  readonly icons: SlotProps<'span'> | undefined;
  readonly icon: SlotProps<'span'> | undefined;
  readonly openIcon: SlotProps<'svg'> | undefined;
  readonly menuSlots: NonNullable<MenuProps['slots']>;
  readonly menuSlotProps: NonNullable<MenuProps['slotProps']>;
}

export function mergeFabMenuPopupProps(first: SlotProps<'div'> | undefined, second: SlotProps<'div'> | undefined) {
  return {
    ...mergeSlotProps<'div'>(first ?? {}, second),
    ref: mergeSlotRefs(first?.ref, second?.ref),
  };
}

function popupReplacement(slots: readonly (ElementType | undefined)[]) {
  const replacements = slots.filter((part) => part !== undefined);
  const selected = replacements[0];

  if (replacements.some((part) => part !== selected)) {
    throw new TypeError('FabMenu actions, paper and list share one popup; use one replacement or the same component.');
  }

  return selected;
}

/** Resolve this component's callbacks once; nested legacy Menu callbacks retain Menu owner state. */
export function resolveFabMenuSlots(
  slots: FabMenuSlots | undefined,
  slotProps: FabMenuSlotProps | undefined,
  ownerState: FabMenuOwnerState,
  legacy: FabMenuPopupProps | undefined,
): ResolvedFabMenuSlots {
  const root = resolveSlotProps(slotProps?.root, ownerState);
  const fab = resolveSlotProps(slotProps?.fab, ownerState);
  const icons = resolveSlotProps(slotProps?.icons, ownerState);
  const icon = resolveSlotProps(slotProps?.icon, ownerState);
  const openIcon = resolveSlotProps(slotProps?.openIcon, ownerState);
  const portal = mergeSlotProps<'div'>(
    { className: fabMenuClasses.portal },
    resolveSlotProps(slotProps?.portal, ownerState),
  );
  const backdrop = mergeSlotProps<'div'>(
    { className: fabMenuClasses.backdrop },
    resolveSlotProps(slotProps?.backdrop, ownerState),
  );
  const positioner = mergeFabMenuPopupProps(
    {
      className: `${fabMenuPositioner} ${fabMenuClasses.positioner}`,
      ref(node) {
        if (!node) {
          return undefined;
        }

        const contents = Array.from(node.querySelectorAll<HTMLElement>(`.${fabMenuItemClasses.content}`));
        const measure = () => {
          const width = Math.max(...contents.map((element) => element.offsetWidth));

          if (width > 0) {
            node.style.setProperty('--_fab-menu-content-width', `${width}px`);
          }
        };
        const observer = new ResizeObserver(measure);

        measure();
        contents.forEach((element) => observer.observe(element, { box: 'border-box' }));

        return () => observer.disconnect();
      },
    },
    resolveSlotProps(slotProps?.positioner, ownerState),
  );
  const actions = resolveSlotProps(slotProps?.actions, ownerState);
  const paper = resolveSlotProps(slotProps?.paper, ownerState);
  const list = resolveSlotProps(slotProps?.list, ownerState);
  const legacySlots = legacy?.slots;
  const legacyProps = legacy?.slotProps;
  const selectedPaper = popupReplacement([slots?.actions, slots?.paper, slots?.list]);
  const legacyPaper = popupReplacement([legacySlots?.paper, legacySlots?.list]);
  const parentSurfaceProps = mergeFabMenuPopupProps(
    { className: `${fabMenuClasses.actions} ${fabMenuClasses.paper} ${fabMenuClasses.list}` },
    mergeFabMenuPopupProps(mergeFabMenuPopupProps(actions, paper), list),
  );
  const Portal = slots?.portal ?? legacySlots?.root;
  const Backdrop = slots?.backdrop ?? legacySlots?.backdrop;
  const Positioner = slots?.positioner ?? legacySlots?.positioner;
  const Paper = selectedPaper ?? legacyPaper;
  const menuSlots: NonNullable<MenuProps['slots']> = {
    ...(Portal ? { root: Portal } : {}),
    ...(Backdrop ? { backdrop: Backdrop } : {}),
    ...(Positioner ? { positioner: Positioner } : {}),
    ...(Paper ? { paper: Paper } : {}),
  };

  const mergeMenuPart = (
    value: NonNullable<MenuProps['slotProps']>['root'],
    selected: SlotProps<'div'> | undefined,
  ) => {
    if (typeof value === 'function') {
      return (state: MenuOwnerState) => mergeFabMenuPopupProps(value(state), selected);
    }

    return mergeFabMenuPopupProps(value, selected);
  };
  const menuSlotProps: NonNullable<MenuProps['slotProps']> = {
    root: mergeMenuPart(legacyProps?.root, portal),
    positioner: mergeMenuPart(legacyProps?.positioner, positioner),
    paper: (state) =>
      mergeFabMenuPopupProps(
        mergeFabMenuPopupProps(resolveSlotProps(legacyProps?.paper, state), resolveSlotProps(legacyProps?.list, state)),
        parentSurfaceProps,
      ),
    ...(slots?.backdrop || slotProps?.backdrop || legacySlots?.backdrop || legacyProps?.backdrop
      ? { backdrop: mergeMenuPart(legacyProps?.backdrop, backdrop) }
      : {}),
  };

  return { root, fab, icons, icon, openIcon, menuSlots, menuSlotProps };
}
