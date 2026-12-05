import { createElement } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { Button } from '../button/button.component';
import { Menu } from '../menu/menu.component';
import { resolveSplitButtonSlots, splitButtonPrimaryClick } from './split-button-slots';
import { SplitButtonMenuTrigger } from './split-button-menu-trigger/split-button-menu-trigger.component';
import { splitButtonClasses } from './split-button.classes';
import { splitButtonRoot, splitButtonAction, splitButtonMenuButton, splitButtonChevron } from './split-button.styles';
import type { SplitButtonOwnerState, SplitButtonProps } from './split-button.types';

const sizeClasses = {
  extraSmall: splitButtonClasses.sizeExtraSmall,
  small: splitButtonClasses.sizeSmall,
  medium: splitButtonClasses.sizeMedium,
  large: splitButtonClasses.sizeLarge,
  extraLarge: splitButtonClasses.sizeExtraLarge,
} as const;

/** Passive composition: Button and Menu retain their own interaction/client boundaries. */
export function SplitButton({
  children,
  menu,
  menuButtonLabel,
  variant = 'filled',
  size = 'small',
  startIcon,
  disabled = false,
  loading = false,
  fullWidth = false,
  disableRipple = false,
  onClick,
  buttonProps,
  menuButtonProps,
  menuProps,
  open,
  defaultOpen,
  onOpenChange,
  onClose,
  slots,
  slotProps,
}: SplitButtonProps) {
  const ownerState: SplitButtonOwnerState = {
    children,
    menu,
    menuButtonLabel,
    variant,
    size,
    startIcon,
    disabled,
    loading,
    fullWidth,
    disableRipple,
    ...(onClick ? { onClick } : {}),
    ...(buttonProps ? { buttonProps } : {}),
    ...(menuButtonProps ? { menuButtonProps } : {}),
    ...(menuProps ? { menuProps } : {}),
    ...(open !== undefined ? { open } : {}),
    ...(defaultOpen !== undefined ? { defaultOpen } : {}),
    ...(onOpenChange ? { onOpenChange } : {}),
    ...(onClose ? { onClose } : {}),
  };
  const resolved = resolveSplitButtonSlots(slots, slotProps, ownerState);
  const primaryLabel = resolved.primary['aria-label'] ?? (typeof children === 'string' ? children : undefined);
  const primaryProps = {
    ...mergeSlotProps<'button'>({ className: `${splitButtonAction} ${splitButtonClasses.button}` }, resolved.primary),
    'onClick': splitButtonPrimaryClick(resolved.primary.onClick, onClick),
    'data-md3-split-action': '',
  };
  const trailingProps = {
    ...mergeSlotProps<'button'>(
      { className: `${splitButtonMenuButton} ${splitButtonClasses.menuButton}` },
      resolved.trailing,
    ),
    'type': 'button' as const,
    'aria-label': menuButtonLabel,
    'aria-labelledby': undefined,
    'data-md3-split-menu-button': '',
  };
  const iconProps = {
    ...mergeSlotProps<'svg'>({ className: `${splitButtonChevron} ${splitButtonClasses.icon}` }, resolved.icon),
    'viewBox': '0 0 24 24',
    'aria-hidden': true,
    'focusable': false,
    'tabIndex': resolved.icon?.tabIndex === undefined ? undefined : -1,
  };

  if (!menuButtonLabel.trim()) {
    throw new TypeError('SplitButton requires a menuButtonLabel describing the related choices.');
  }

  return createSlotElement(
    slots?.root ?? 'div',
    {
      ...mergeSlotProps<'div'>(
        {
          className: [
            splitButtonRoot,
            splitButtonClasses.root,
            splitButtonClasses[variant],
            sizeClasses[size],
            (disabled || loading) && splitButtonClasses.disabled,
            loading && splitButtonClasses.loading,
            fullWidth && splitButtonClasses.fullWidth,
          ]
            .filter(Boolean)
            .join(' '),
        },
        resolved.root,
      ),
      'role': 'group',
      'aria-label': resolved.root?.['aria-label'] ?? (resolved.root?.['aria-labelledby'] ? undefined : primaryLabel),
      'data-md3-split-button': '',
      'data-size': size,
      'data-full-width': fullWidth,
    },
    createElement(
      Button,
      {
        variant,
        size,
        ...(startIcon === undefined ? {} : { startIcon }),
        disabled: resolved.actionDisabled,
        loading,
        disableRipple,
        ...(resolved.href === undefined ? {} : { href: resolved.href }),
        ...(resolved.loadingIndicator === undefined ? {} : { loadingIndicator: resolved.loadingIndicator }),
        slots: resolved.primarySlots,
        slotProps: { ...resolved.primaryProps, root: primaryProps },
      },
      children,
    ),
    createElement(
      Menu,
      {
        placement: 'bottom-end',
        ...resolved.menuOptions,
        ...(open !== undefined ? { open } : {}),
        ...(defaultOpen !== undefined ? { defaultOpen } : {}),
        ...(onOpenChange ? { onOpenChange } : {}),
        ...(onClose ? { onClose } : {}),
        disabled: resolved.trailingDisabled,
        slots: resolved.menuSlots,
        slotProps: resolved.menuSlotProps,
        trigger: createElement(
          SplitButtonMenuTrigger,
          {
            buttonProps: {
              variant,
              size,
              disabled: resolved.trailingDisabled,
              disableRipple,
              slots: slots?.menuButton ? { root: slots.menuButton } : {},
              slotProps: { root: trailingProps },
            },
          },
          createSlotElement(slots?.icon ?? 'svg', iconProps, <path d="m7 10 5 5 5-5" />),
        ),
      },
      menu,
    ),
  );
}

registerSlotComponent(SplitButton);
