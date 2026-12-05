import type { Ref } from 'react';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import type { SlotProps, SlotPropsValue } from '../../../internal/slots/slots.types';
import { MenuItemContent } from '../../menu-item-content/menu-item-content.component';
import { menuItemBody } from '../../menu-item-content/menu-item-content.styles';
import type { MenuItemContentProps, MenuItemRootSlotProps, MenuItemSlots } from '../menu.types';

interface PresentationSlotProps<OwnerState> {
  readonly root?: SlotPropsValue<MenuItemRootSlotProps, OwnerState>;
  readonly content?: SlotPropsValue<SlotProps<'span'>, OwnerState>;
  readonly leadingIcon?: SlotPropsValue<SlotProps<'span'>, OwnerState>;
  readonly label?: SlotPropsValue<SlotProps<'span'>, OwnerState>;
  readonly supportingText?: SlotPropsValue<SlotProps<'span'>, OwnerState>;
  readonly trailing?: SlotPropsValue<SlotProps<'span'>, OwnerState>;
}

/** Passive native class forwarding; each public row owns its own literal class map and skin. */
export interface MenuItemPresentationClassNames {
  readonly content?: string;
  readonly leadingIcon?: string;
  readonly label?: string;
  readonly supportingText?: string;
  readonly trailing?: string;
  readonly text?: string;
  readonly labelContainer?: string;
  readonly supportingTextContainer?: string;
  readonly trailingContainer?: string;
}

interface PresentationProps<OwnerState> extends MenuItemContentProps {
  readonly ownerState: OwnerState;
  readonly slots?: MenuItemSlots | undefined;
  readonly slotProps?: PresentationSlotProps<OwnerState> | undefined;
  readonly generatedLabelId: string;
  readonly generatedDescriptionId: string;
  readonly rippleRef: Ref<HTMLSpanElement>;
  readonly classNames?: MenuItemPresentationClassNames | undefined;
}

/** Resolve one row's parts together, including live checkable state supplied by Base UI. */
export function menuItemPresentation<OwnerState>({
  ownerState,
  slots,
  slotProps,
  children,
  leading,
  trailing,
  supportingText,
  generatedLabelId,
  generatedDescriptionId,
  rippleRef,
  classNames,
}: PresentationProps<OwnerState>) {
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const contentSlotProps = resolveSlotProps(slotProps?.content, ownerState);
  const leadingIconSlotProps = resolveSlotProps(slotProps?.leadingIcon, ownerState);
  const labelSlotProps = resolveSlotProps(slotProps?.label, ownerState);
  const supportingTextSlotProps = resolveSlotProps(slotProps?.supportingText, ownerState);
  const trailingSlotProps = resolveSlotProps(slotProps?.trailing, ownerState);
  const labelId = labelSlotProps?.id?.trim() ? labelSlotProps.id : generatedLabelId;
  const descriptionId = supportingTextSlotProps?.id?.trim() ? supportingTextSlotProps.id : generatedDescriptionId;
  const content = (checked = false) => (
    <>
      <span ref={rippleRef} className={rippleSurface} aria-hidden="true" />
      {createSlotElement(
        slots?.content ?? 'span',
        {
          ...mergeSlotProps<'span'>(
            { className: `${menuItemBody}${classNames?.content ? ` ${classNames.content}` : ''}` },
            contentSlotProps,
          ),
          'data-md3-menu-item-body': '',
        },
        <MenuItemContent
          leading={leading}
          trailing={trailing}
          supportingText={supportingText}
          checked={checked}
          labelId={labelId}
          descriptionId={descriptionId}
          slots={slots}
          slotProps={{
            leadingIcon: mergeSlotProps<'span'>({ className: classNames?.leadingIcon }, leadingIconSlotProps),
            label: mergeSlotProps<'span'>({ className: classNames?.label }, labelSlotProps),
            supportingText: mergeSlotProps<'span'>({ className: classNames?.supportingText }, supportingTextSlotProps),
            trailing: mergeSlotProps<'span'>({ className: classNames?.trailing }, trailingSlotProps),
          }}
          classNames={{
            textLayout: classNames?.text,
            primary: classNames?.labelContainer,
            secondary: classNames?.supportingTextContainer,
            trailingContainer: classNames?.trailingContainer,
          }}
        >
          {children}
        </MenuItemContent>,
      )}
    </>
  );

  return {
    rootSlotProps,
    content,
    ariaProps: {
      'aria-labelledby': rootSlotProps?.['aria-labelledby'] ?? (rootSlotProps?.['aria-label'] ? undefined : labelId),
      'aria-describedby': rootSlotProps?.['aria-describedby'] ?? (supportingText != null ? descriptionId : undefined),
    },
  };
}
