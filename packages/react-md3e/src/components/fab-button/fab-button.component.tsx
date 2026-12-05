import type { ComponentPropsWithRef } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { createSlotElement } from '../../internal/slots/render-slot-element';
import type { SlotProps } from '../../internal/slots/slots.types';
import { Button } from '../button/button.component';
import type { FabColor, FabSize } from '../fab/fab.types';
import { fabButtonClasses } from './fab-button.classes';
import { fabButton } from './fab-button.styles';
import type { FabButtonProps } from './fab-button.types';

const sizeClasses = {
  small: fabButtonClasses.sizeSmall,
  regular: fabButtonClasses.sizeRegular,
  medium: fabButtonClasses.sizeMedium,
  large: fabButtonClasses.sizeLarge,
} satisfies Record<FabSize, string>;

const colorClasses = {
  primaryContainer: fabButtonClasses.colorPrimaryContainer,
  secondaryContainer: fabButtonClasses.colorSecondaryContainer,
  tertiaryContainer: fabButtonClasses.colorTertiaryContainer,
  primary: fabButtonClasses.colorPrimary,
  secondary: fabButtonClasses.colorSecondary,
  tertiary: fabButtonClasses.colorTertiary,
  surface: fabButtonClasses.colorSurface,
} satisfies Record<FabColor, string>;

/** Shared presentation; Button retains the native interaction/ripple client boundary. */
export function FabButton({
  size = 'regular',
  color = 'primaryContainer',
  lowered = false,
  disabled = false,
  disableRipple = false,
  iconOnly = false,
  extended = true,
  startIcon,
  rootComponent,
  rootProps,
  iconComponent = 'span',
  iconProps,
  children,
  ...props
}: FabButtonProps) {
  const nativeProps = props as ComponentPropsWithRef<'button'>;
  const selectedRootProps = rootProps as SlotProps<'button'> | undefined;
  const merged = mergeSlotProps<'button'>(nativeProps, selectedRootProps);
  const appearance = {
    ...merged,
    'className': [
      fabButton,
      fabButtonClasses.root,
      sizeClasses[size],
      colorClasses[color],
      lowered && fabButtonClasses.lowered,
      iconOnly && fabButtonClasses.iconOnly,
      merged.className,
    ]
      .filter(Boolean)
      .join(' '),
    'ref': mergeSlotRefs(nativeProps.ref, selectedRootProps?.ref),
    'aria-disabled': disabled || undefined,
    'aria-pressed': undefined,
    'data-md3-fab-button': '',
    'data-fab-size': size,
    'data-fab-color': color,
    'data-lowered': lowered,
    'data-icon-only': iconOnly,
    'data-extended': extended,
  } as const;
  const content = iconOnly
    ? createSlotElement(
        iconComponent,
        {
          ...iconProps,
          'className': [fabButtonClasses.icon, iconProps?.className].filter(Boolean).join(' '),
          'data-md3-fab-icon': '',
          'aria-hidden': true,
          ...(iconProps?.tabIndex === undefined && iconComponent === 'span' ? {} : { tabIndex: -1 }),
        },
        children,
      )
    : children;
  const buttonSlots = {
    ...(rootComponent ? { root: rootComponent } : {}),
    ...(!iconOnly ? { startIcon: iconComponent } : {}),
  };
  const startIconProps =
    !iconOnly && (iconProps || iconComponent !== 'span')
      ? {
          ...iconProps,
          ...(iconProps?.tabIndex === undefined && iconComponent === 'span' ? {} : { tabIndex: -1 }),
        }
      : undefined;

  if ('href' in props) {
    return (
      <Button
        href={props.href}
        disabled={disabled}
        disableRipple={disableRipple}
        startIcon={startIcon}
        slots={buttonSlots}
        slotProps={{
          root: { ...appearance, href: props.href } as SlotProps<'a'>,
          ...(startIconProps ? { startIcon: startIconProps } : {}),
        }}
      >
        {content}
      </Button>
    );
  }

  return (
    <Button
      disabled={disabled}
      disableRipple={disableRipple}
      startIcon={startIcon}
      slots={buttonSlots}
      slotProps={{ root: appearance, ...(startIconProps ? { startIcon: startIconProps } : {}) }}
    >
      {content}
    </Button>
  );
}
