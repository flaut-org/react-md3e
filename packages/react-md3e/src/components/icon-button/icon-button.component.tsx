'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { mergeProps } from '@base-ui/react/merge-props';
import { createElement } from 'react';
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { registerSlotComponent, slotRender } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { iconButtonRoot, iconButtonContainer, iconButtonIcon } from './icon-button.styles';
import { iconButtonClasses } from './icon-button.classes';
import type { IconButtonOwnerState, IconButtonProps } from './icon-button.types';

const sizeClasses = {
  extraSmall: iconButtonClasses.sizeExtraSmall,
  small: iconButtonClasses.sizeSmall,
  medium: iconButtonClasses.sizeMedium,
  large: iconButtonClasses.sizeLarge,
  extraLarge: iconButtonClasses.sizeExtraLarge,
} as const;

const widthClasses = {
  narrow: iconButtonClasses.widthNarrow,
  default: iconButtonClasses.widthDefault,
  wide: iconButtonClasses.widthWide,
} as const;

export function IconButton({
  variant = 'filled',
  size = 'small',
  shape = 'round',
  width = 'default',
  selected,
  disabled = false,
  disableRipple = false,
  children,
  slots,
  slotProps,
}: IconButtonProps) {
  const ownerState: IconButtonOwnerState = { variant, size, shape, width, selected, disabled, disableRipple };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const rootProps = mergeSlotProps<'button'>(
    {
      className: [
        iconButtonRoot,
        iconButtonClasses.root,
        iconButtonClasses[variant],
        sizeClasses[size],
        widthClasses[width],
        iconButtonClasses[shape],
        selected === true && iconButtonClasses.selected,
        selected === false && iconButtonClasses.unselected,
        disabled && iconButtonClasses.disabled,
      ]
        .filter(Boolean)
        .join(' '),
    },
    rootSlotProps,
  );
  const Root = slots?.root;
  const { ref: rippleRef, handlers } = useRipple(disabled || disableRipple);

  if (!rootProps['aria-label']?.trim() && !rootProps['aria-labelledby']?.trim()) {
    throw new TypeError('IconButton requires a non-empty aria-label or aria-labelledby in slotProps.root.');
  }

  return (
    <BaseButton
      {...mergeProps<'button'>(handlers, rootProps)}
      type={rootProps.type ?? 'button'}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      aria-pressed={selected}
      role="button"
      nativeButton={!Root || Root === 'button' || typeof Root !== 'string'}
      render={slotRender(Root ? createElement(Root) : undefined)}
      data-md3-icon-button=""
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      data-width={width}
    >
      <span
        className={`${iconButtonContainer} ${iconButtonClasses.container}`}
        data-md3-icon-button-container=""
        aria-hidden="true"
      >
        <span ref={rippleRef} className={rippleSurface} />
        <span className={`${iconButtonIcon} ${iconButtonClasses.icon}`}>{children}</span>
      </span>
    </BaseButton>
  );
}

registerSlotComponent(IconButton, 'root', { selectedFromPressed: true });
