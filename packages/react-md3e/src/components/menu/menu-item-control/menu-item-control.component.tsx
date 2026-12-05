'use client';

import { createElement, useContext, useId } from 'react';
import type { ElementType } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRipple } from '../../../internal/hooks/use-ripple.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, renderSlotElement, slotRender } from '../../../internal/slots/render-slot-element';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { MenuContext } from '../contexts/menu.context';
import { clickMenuItem, menuTextValue } from '../menu.helpers';
import { menuItem } from '../../menu-item-content/menu-item-content.styles';
import { menuItemPresentation } from './menu-item-presentation';
import type { MenuItemPresentationClassNames } from './menu-item-presentation';
import type {
  MenuItemProps,
  MenuItemOwnerState,
  MenuItemRootSlotProps,
  MenuCheckboxItemProps,
  MenuCheckboxItemOwnerState,
  MenuRadioItemProps,
  MenuRadioItemOwnerState,
} from '../menu.types';

type ControlProps = (
  | (MenuItemProps & { readonly kind: 'action' })
  | (MenuCheckboxItemProps & { readonly kind: 'checkbox' })
  | (MenuRadioItemProps & { readonly kind: 'radio' })
) & {
  readonly classNames?: MenuItemPresentationClassNames & {
    readonly root?: string;
    readonly selected?: string;
    readonly checked?: string;
    readonly disabled?: string;
  };
};

function nativeMenuItemProps(props: MenuItemRootSlotProps | undefined) {
  const attributes = { ...props };
  const protectedNames = [
    'role',
    'tabIndex',
    'aria-disabled',
    'aria-checked',
    'aria-selected',
    'data-disabled',
    'data-highlighted',
    'data-focus-visible',
    'data-selected',
    'data-checked',
  ] as const;

  for (const name of protectedNames) {
    delete attributes[name];
  }

  return attributes;
}

/** Base UI registers these rows by refs/index; their resolved native slot owns an explicit DOM id. */
function renderCheckableMenuItem(
  attributes: object,
  presentation: ReturnType<typeof menuItemPresentation>,
  Root: ElementType | undefined,
  checked: boolean,
) {
  const rootId = presentation.rootSlotProps?.id;

  return renderSlotElement(
    createSlotElement(
      Root ?? 'div',
      {
        ...nativeMenuItemProps(presentation.rootSlotProps),
        ...presentation.ariaProps,
        'data-md3-menu-item': '',
      },
      presentation.content(checked),
    ),
    { ...attributes, ...(rootId === undefined ? {} : { id: rootId }) },
  );
}

export function MenuItemControl({ kind, classNames, ...publicProps }: ControlProps) {
  const { slots, slotProps, ...ownProps } = publicProps as MenuItemProps;
  const {
    disabled = false,
    disableRipple = false,
    closeOnClick,
    textValue,
    children,
    leading,
    trailing,
    supportingText,
    onClick,
    ...props
  } = ownProps;
  const context = useContext(MenuContext);
  const generatedLabelId = useId();
  const generatedDescriptionId = useId();
  const isDisabled = disabled || context.disabled;
  const { ref: rippleRef, handlers } = useRipple(isDisabled || disableRipple);
  const primitiveProps = {
    ...mergeProps<'div'>(handlers, { onClick: (event) => clickMenuItem(event, onClick) }),
    'className': classNames?.root ?? menuItem,
    'data-md3-menu-item': '',
    'disabled': isDisabled,
    'label': menuTextValue(children, textValue),
  };

  if (kind === 'checkbox') {
    const {
      slots: checkboxSlots,
      slotProps: checkboxSlotProps,
      ...checkboxOwnProps
    } = publicProps as MenuCheckboxItemProps;
    const { checked, defaultChecked, onChange } = checkboxOwnProps;

    return (
      <BaseMenu.CheckboxItem
        {...primitiveProps}
        className={(state) =>
          `${primitiveProps.className}${state.checked && classNames?.checked ? ` ${classNames.checked}` : ''}${state.disabled && classNames?.disabled ? ` ${classNames.disabled}` : ''}`
        }
        checked={checked}
        defaultChecked={defaultChecked}
        closeOnClick={closeOnClick ?? false}
        nativeButton={checkboxSlots?.root === 'button'}
        onCheckedChange={(next, details) => {
          const prevented = details.event.defaultPrevented;

          if (onChange?.(details.event, next) === false || (!prevented && details.event.defaultPrevented)) {
            details.cancel();
          }
        }}
        render={(attributes, state) => {
          const ownerState: MenuCheckboxItemOwnerState = {
            ...checkboxOwnProps,
            checked: state.checked,
            disabled: state.disabled,
            disableRipple,
            closeOnClick: closeOnClick ?? false,
          };
          const presentation = menuItemPresentation({
            ...checkboxOwnProps,
            ownerState,
            slots: checkboxSlots,
            slotProps: checkboxSlotProps,
            generatedLabelId,
            generatedDescriptionId,
            rippleRef,
            classNames,
          });

          return renderCheckableMenuItem(attributes, presentation, checkboxSlots?.root, state.checked);
        }}
      />
    );
  }

  if (kind === 'radio') {
    const { slots: radioSlots, slotProps: radioSlotProps, ...radioOwnProps } = publicProps as MenuRadioItemProps;

    return (
      <BaseMenu.RadioItem
        {...primitiveProps}
        className={(state) =>
          `${primitiveProps.className}${state.checked && classNames?.checked ? ` ${classNames.checked}` : ''}${state.disabled && classNames?.disabled ? ` ${classNames.disabled}` : ''}`
        }
        value={radioOwnProps.value}
        closeOnClick={closeOnClick ?? true}
        nativeButton={radioSlots?.root === 'button'}
        render={(attributes, state) => {
          const ownerState: MenuRadioItemOwnerState = {
            ...radioOwnProps,
            checked: state.checked,
            disabled: state.disabled,
            disableRipple,
            closeOnClick: closeOnClick ?? true,
          };
          const presentation = menuItemPresentation({
            ...radioOwnProps,
            ownerState,
            slots: radioSlots,
            slotProps: radioSlotProps,
            generatedLabelId,
            generatedDescriptionId,
            rippleRef,
            classNames,
          });

          return renderCheckableMenuItem(attributes, presentation, radioSlots?.root, state.checked);
        }}
      />
    );
  }

  const ownerState: MenuItemOwnerState = {
    ...ownProps,
    disabled: isDisabled,
    disableRipple,
    closeOnClick: closeOnClick ?? true,
    selected: ownProps.selected ?? false,
  };
  const { rootSlotProps, content, ariaProps } = menuItemPresentation({
    ...ownProps,
    ownerState,
    slots,
    slotProps,
    generatedLabelId,
    generatedDescriptionId,
    rippleRef,
    classNames,
  });
  const common = {
    ...mergeSlotProps<'div'>(
      {
        ...primitiveProps,
        className: `${primitiveProps.className}${isDisabled && classNames?.disabled ? ` ${classNames.disabled}` : ''}${ownerState.selected && classNames?.selected ? ` ${classNames.selected}` : ''}`,
      },
      nativeMenuItemProps(rootSlotProps) as SlotProps<'div'>,
    ),
    ...ariaProps,
    'data-md3-menu-item': '',
  };

  const { selected = false, href, target, rel, download } = props;
  const Root = slots?.root ?? (href ? 'a' : undefined);

  return (
    <BaseMenu.Item
      {...common}
      ref={rootSlotProps?.ref}
      closeOnClick={closeOnClick ?? true}
      data-selected={selected}
      nativeButton={Root === 'button'}
      render={slotRender(
        Root ? createElement(Root, { href: isDisabled ? undefined : href, target, rel, download }) : undefined,
      )}
    >
      {content()}
    </BaseMenu.Item>
  );
}
