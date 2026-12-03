import type { Ref } from 'react';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import {
  navigationItemSurface,
  navigationItemIndicator,
  navigationItemIcon,
  navigationItemInlineLabel,
  navigationItemBottomLabel,
  navigationItemBadge,
  navigationItemFocus,
  navigationItemInlineFocus,
} from '../navigation-item.styles';
import type { NavigationItemOwnerState, NavigationItemSlotProps, NavigationItemSlots } from '../navigation-item.types';

type ContentSlot = Exclude<keyof NavigationItemSlots, 'root'>;
interface NavigationItemContentProps {
  readonly ownerState: NavigationItemOwnerState;
  readonly slots: Pick<NavigationItemSlots, ContentSlot> | undefined;
  readonly slotProps: Pick<NavigationItemSlotProps, ContentSlot> | undefined;
  readonly rippleRef: Ref<HTMLSpanElement>;
}

export function NavigationItemContent({ ownerState, slots, slotProps, rippleRef }: NavigationItemContentProps) {
  const { selected, label, icon, selectedIcon, badge } = ownerState;
  const focusProps = resolveSlotProps(slotProps?.focusRing, ownerState);
  const surfaceProps = resolveSlotProps(slotProps?.surface, ownerState);
  const inlineFocusProps = resolveSlotProps(slotProps?.inlineFocusRing, ownerState);
  const indicatorProps = resolveSlotProps(slotProps?.indicator, ownerState);
  const rippleProps = resolveSlotProps(slotProps?.ripple, ownerState);
  const iconProps = icon != null || selectedIcon != null ? resolveSlotProps(slotProps?.icon, ownerState) : undefined;
  const labelProps = label != null ? resolveSlotProps(slotProps?.label, ownerState) : undefined;
  const bottomLabelProps = label != null ? resolveSlotProps(slotProps?.bottomLabel, ownerState) : undefined;
  const badgeProps = badge != null ? resolveSlotProps(slotProps?.badge, ownerState) : undefined;

  return (
    <>
      {createSlotElement(slots?.focusRing ?? 'span', {
        ...mergeSlotProps<'span'>({ className: navigationItemFocus }, focusProps),
        'data-md3-navigation-focus-ring': '',
        'aria-hidden': true,
        'tabIndex': slots?.focusRing || focusProps?.tabIndex !== undefined ? -1 : undefined,
      })}
      {createSlotElement(
        slots?.surface ?? 'span',
        {
          ...mergeSlotProps<'span'>({ className: navigationItemSurface }, surfaceProps),
          'data-md3-navigation-surface': '',
        },
        createSlotElement(slots?.inlineFocusRing ?? 'span', {
          ...mergeSlotProps<'span'>({ className: navigationItemInlineFocus }, inlineFocusProps),
          'data-md3-navigation-inline-focus-ring': '',
          'aria-hidden': true,
          'tabIndex': slots?.inlineFocusRing || inlineFocusProps?.tabIndex !== undefined ? -1 : undefined,
        }),
        createSlotElement(slots?.indicator ?? 'span', {
          ...mergeSlotProps<'span'>({ className: navigationItemIndicator }, indicatorProps),
          'data-md3-navigation-indicator': '',
          'aria-hidden': true,
          'tabIndex': slots?.indicator || indicatorProps?.tabIndex !== undefined ? -1 : undefined,
        }),
        createSlotElement(slots?.ripple ?? 'span', {
          ...mergeSlotProps<'span'>({ className: rippleSurface }, rippleProps),
          'ref': mergeSlotRefs(rippleRef, rippleProps?.ref),
          'aria-hidden': true,
          'tabIndex': slots?.ripple || rippleProps?.tabIndex !== undefined ? -1 : undefined,
        }),
        icon != null || selectedIcon != null
          ? createSlotElement(
              slots?.icon ?? 'span',
              {
                ...mergeSlotProps<'span'>({ className: navigationItemIcon }, iconProps),
                'data-md3-navigation-icon': '',
                'aria-hidden': true,
                'tabIndex': slots?.icon || iconProps?.tabIndex !== undefined ? -1 : undefined,
              },
              selected ? (selectedIcon ?? icon) : (icon ?? selectedIcon),
            )
          : null,
        label != null
          ? createSlotElement(
              slots?.label ?? 'span',
              {
                ...mergeSlotProps<'span'>({ className: navigationItemInlineLabel }, labelProps),
                'data-md3-navigation-inline-label': '',
              },
              <span>{label}</span>,
            )
          : null,
        badge != null
          ? createSlotElement(
              slots?.badge ?? 'span',
              {
                ...mergeSlotProps<'span'>({ className: navigationItemBadge }, badgeProps),
                'data-md3-navigation-badge': '',
              },
              badge,
            )
          : null,
      )}
      {label != null &&
        createSlotElement(
          slots?.bottomLabel ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: navigationItemBottomLabel }, bottomLabelProps),
            'data-md3-navigation-bottom-label': '',
            'aria-hidden': true,
            'tabIndex': slots?.bottomLabel || bottomLabelProps?.tabIndex !== undefined ? -1 : undefined,
          },
          <span>{label}</span>,
        )}
    </>
  );
}
