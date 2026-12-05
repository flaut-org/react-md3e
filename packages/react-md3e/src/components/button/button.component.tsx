'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { mergeProps } from '@base-ui/react/merge-props';

import { createElement } from 'react';
import type { ComponentPropsWithRef, ElementType, MouseEvent, ReactElement } from 'react';
import { registerSlotComponent, slotRender, createSlotElement } from '../../internal/slots/render-slot-element';
import { ButtonLoadingIndicator } from './button-loading-indicator/button-loading-indicator.component';
import type { ButtonProps, ButtonLinkProps, ButtonOwnerState, ButtonSize } from './button.types';
import { buttonClasses } from './button.classes';
import { buttonRoot, buttonIcon, buttonLabel } from './button.styles';
import { rippleSurface } from '../../internal/ripple/ripple.styles';
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../internal/slots/slots.types';

const sizeClasses = {
  extraSmall: buttonClasses.sizeExtraSmall,
  small: buttonClasses.sizeSmall,
  medium: buttonClasses.sizeMedium,
  large: buttonClasses.sizeLarge,
  extraLarge: buttonClasses.sizeExtraLarge,
} satisfies Record<ButtonSize, string>;

/** Base UI owns button semantics; our client behavior adds the MD3 press ripple. */
export function Button(props: ButtonLinkProps): ReactElement;
export function Button<C extends ElementType = 'button'>(props: ButtonProps<C>): ReactElement;

export function Button<C extends ElementType = 'button'>({
  component,
  href,
  slots,
  slotProps,
  variant = 'filled',
  size = 'small',
  shape = 'round',
  selected,
  startIcon,
  endIcon,
  disabled = false,
  loading = false,
  loadingIndicator,
  fullWidth = false,
  disableRipple = false,
  children,
}: ButtonProps<C> | ButtonLinkProps) {
  const ownerState: ButtonOwnerState = { variant, size, shape, selected, disabled, loading, fullWidth, disableRipple };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const rootComponent = slots?.root ?? component;
  const { ref: rippleRef, handlers } = useRipple(disabled || loading || disableRipple);

  if (variant === 'text' && selected !== undefined) {
    throw new TypeError('MD3 text buttons do not support toggle selection.');
  }

  const unavailable = disabled || loading;
  const className = [
    buttonRoot,
    buttonClasses.root,
    buttonClasses[variant],
    sizeClasses[size],
    buttonClasses[shape],
    selected === true && buttonClasses.selected,
    selected === false && buttonClasses.unselected,
    unavailable && buttonClasses.disabled,
    loading && buttonClasses.loading,
    fullWidth && buttonClasses.fullWidth,
  ]
    .filter(Boolean)
    .join(' ');
  const rootProps = mergeSlotProps<'button'>(
    { className, ...(href === undefined ? {} : { href }) },
    rootSlotProps as SlotProps<'button'> | undefined,
  );
  const link = ('href' in rootProps && typeof rootProps.href === 'string') || rootComponent === 'a';
  const content = (
    <>
      <span ref={rippleRef} className={rippleSurface} aria-hidden="true" />
      {startIcon != null &&
        createSlotElement(
          slots?.startIcon ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${buttonIcon} ${buttonClasses.startIcon}` },
              resolveSlotProps(slotProps?.startIcon, ownerState),
            ),
            'data-md3-icon': 'start',
            'aria-hidden': true,
          },
          startIcon,
        )}
      {createSlotElement(
        slots?.label ?? 'span',
        mergeSlotProps<'span'>(
          { className: `${buttonLabel} ${buttonClasses.label}` },
          resolveSlotProps(slotProps?.label, ownerState),
        ),
        children,
      )}
      {endIcon != null &&
        createSlotElement(
          slots?.endIcon ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${buttonIcon} ${buttonClasses.endIcon}` },
              resolveSlotProps(slotProps?.endIcon, ownerState),
            ),
            'data-md3-icon': 'end',
            'aria-hidden': true,
          },
          endIcon,
        )}
      {loading && (
        <ButtonLoadingIndicator
          component={slots?.loadingIndicator ?? 'span'}
          slotProps={resolveSlotProps(slotProps?.loadingIndicator, ownerState)}
        >
          {loadingIndicator}
        </ButtonLoadingIndicator>
      )}
    </>
  );
  const attributes = {
    'data-md3-button': '',
    'data-variant': variant,
    'data-size': size,
    'data-shape': shape,
    'data-ripple': disableRipple ? 'disabled' : 'enabled',
    'data-loading': loading,
    'data-full-width': fullWidth,
    'aria-pressed': selected,
    'aria-busy': loading || undefined,
  } as const;

  if (link) {
    const nativeProps: ComponentPropsWithRef<'a'> = mergeProps<'a'>(handlers, rootProps as ComponentPropsWithRef<'a'>);

    return createSlotElement(
      rootComponent ?? 'a',
      {
        ...nativeProps,
        ...attributes,
        'href': unavailable ? undefined : nativeProps.href,
        'role': unavailable ? 'link' : nativeProps.role,
        'aria-disabled': unavailable || undefined,
        'tabIndex': unavailable ? -1 : nativeProps.tabIndex,
        'onClick': (event: MouseEvent<HTMLAnchorElement>) => {
          if (unavailable) {
            event.preventDefault();
          } else {
            nativeProps.onClick?.(event);
          }
        },
        'onAuxClick': (event: MouseEvent<HTMLAnchorElement>) => {
          if (unavailable) {
            event.preventDefault();
          } else {
            nativeProps.onAuxClick?.(event);
          }
        },
      },
      content,
    );
  }

  return (
    <BaseButton
      {...mergeProps<'button'>(handlers, rootProps)}
      {...attributes}
      nativeButton={!rootComponent || rootComponent === 'button' || typeof rootComponent !== 'string'}
      type={rootProps.type ?? 'button'}
      disabled={unavailable}
      render={slotRender(rootComponent ? createElement(rootComponent) : undefined)}
    >
      {content}
    </BaseButton>
  );
}

registerSlotComponent(Button, 'root', { selectedFromPressed: true });
