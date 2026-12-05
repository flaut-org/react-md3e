'use client';

import { createElement } from 'react';
import type { ComponentPropsWithRef, MouseEvent } from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRipple } from '../../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent, slotRender } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { cardActionAreaClasses } from './card-action-area.classes';
import { cardActionArea } from './card-action-area.styles';
import type { CardActionAreaOwnerState, CardActionAreaProps } from './card-action-area.types';

export function CardActionArea(props: CardActionAreaProps) {
  const { disabled = false, disableRipple = false, children, slots, slotProps, href } = props;
  const ownerState: CardActionAreaOwnerState = { disabled, disableRipple, href };
  const { ref: rippleRef, handlers } = useRipple(disabled || disableRipple);
  const rippleProps = resolveSlotProps(slotProps?.ripple, ownerState);
  const content = createSlotElement(slots?.ripple ?? 'span', {
    ...mergeSlotProps<'span'>({ className: `${rippleSurface} ${cardActionAreaClasses.ripple}` }, rippleProps),
    'ref': mergeSlotRefs(rippleRef, rippleProps?.ref),
    'aria-hidden': true,
    'tabIndex': slots?.ripple === undefined && rippleProps?.tabIndex === undefined ? undefined : -1,
  });

  if (href !== undefined) {
    const rootProps = resolveSlotProps(slotProps?.root, ownerState);
    const linkProps: ComponentPropsWithRef<'a'> = mergeProps<'a'>(
      handlers,
      mergeSlotProps<'a'>({ className: `${cardActionArea} ${cardActionAreaClasses.root}` }, rootProps),
    );

    return createSlotElement(
      slots?.root ?? 'a',
      {
        ...linkProps,
        'href': disabled ? undefined : href,
        'role': disabled ? 'link' : linkProps.role,
        'aria-disabled': disabled || undefined,
        'tabIndex': disabled ? -1 : linkProps.tabIndex,
        'data-md3-card-action-area': '',
        'data-ripple': disableRipple ? 'disabled' : 'enabled',
        'onClick': (event: MouseEvent<HTMLAnchorElement>) => {
          if (disabled) {
            event.preventDefault();
          } else {
            linkProps.onClick?.(event);
          }
        },
        'onAuxClick': (event: MouseEvent<HTMLAnchorElement>) => {
          if (disabled) {
            event.preventDefault();
          } else {
            linkProps.onAuxClick?.(event);
          }
        },
      },
      content,
      children,
    );
  }

  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const Root = slots?.root;

  return (
    <BaseButton
      {...mergeProps<'button'>(
        handlers,
        mergeSlotProps<'button'>({ className: `${cardActionArea} ${cardActionAreaClasses.root}` }, rootProps),
      )}
      type={rootProps?.type ?? 'button'}
      disabled={disabled}
      data-md3-card-action-area=""
      data-ripple={disableRipple ? 'disabled' : 'enabled'}
      nativeButton={!Root || Root === 'button' || typeof Root !== 'string'}
      render={slotRender(Root ? createElement(Root) : undefined)}
    >
      {content}
      {children}
    </BaseButton>
  );
}

registerSlotComponent(CardActionArea, 'root');
