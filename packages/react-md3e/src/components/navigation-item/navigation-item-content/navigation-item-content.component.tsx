import type { Ref } from 'react';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { navigationAnatomyClasses } from '../../navigation/navigation-anatomy.classes';
import { navigationItemClasses } from '../navigation-item.classes';
import {
  navigationItemSurface,
  navigationItemIndicator,
  navigationItemIcon,
  navigationItemInlineLabel,
  navigationItemBottomLabel,
  navigationItemBadge,
  navigationItemFocus,
  navigationItemInlineFocus,
  navigationItemBottomLabelContent,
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
        ...mergeSlotProps<'span'>(
          { className: `${navigationItemFocus} ${navigationItemClasses.focusRing}` },
          focusProps,
        ),
        'data-md3-navigation-focus-ring': '',
        'aria-hidden': true,
        'tabIndex': slots?.focusRing || focusProps?.tabIndex !== undefined ? -1 : undefined,
      })}
      {createSlotElement(
        slots?.surface ?? 'span',
        {
          ...mergeSlotProps<'span'>(
            { className: `${navigationItemSurface} ${navigationItemClasses.surface}` },
            surfaceProps,
          ),
          'data-md3-navigation-surface': '',
        },
        createSlotElement(slots?.inlineFocusRing ?? 'span', {
          ...mergeSlotProps<'span'>(
            { className: `${navigationItemInlineFocus} ${navigationItemClasses.inlineFocusRing}` },
            inlineFocusProps,
          ),
          'data-md3-navigation-inline-focus-ring': '',
          'aria-hidden': true,
          'tabIndex': slots?.inlineFocusRing || inlineFocusProps?.tabIndex !== undefined ? -1 : undefined,
        }),
        createSlotElement(slots?.indicator ?? 'span', {
          ...mergeSlotProps<'span'>(
            { className: `${navigationItemIndicator} ${navigationItemClasses.indicator}` },
            indicatorProps,
          ),
          'data-md3-navigation-indicator': '',
          'aria-hidden': true,
          'tabIndex': slots?.indicator || indicatorProps?.tabIndex !== undefined ? -1 : undefined,
        }),
        createSlotElement(slots?.ripple ?? 'span', {
          ...mergeSlotProps<'span'>({ className: `${rippleSurface} ${navigationItemClasses.ripple}` }, rippleProps),
          'ref': mergeSlotRefs(rippleRef, rippleProps?.ref),
          'aria-hidden': true,
          'tabIndex': slots?.ripple || rippleProps?.tabIndex !== undefined ? -1 : undefined,
        }),
        icon != null || selectedIcon != null
          ? createSlotElement(
              slots?.icon ?? 'span',
              {
                ...mergeSlotProps<'span'>(
                  { className: `${navigationItemIcon} ${navigationItemClasses.icon}` },
                  iconProps,
                ),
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
                ...mergeSlotProps<'span'>(
                  { className: `${navigationItemInlineLabel} ${navigationItemClasses.label}` },
                  labelProps,
                ),
                'data-md3-navigation-inline-label': '',
              },
              <span className={navigationAnatomyClasses.itemLabelContent}>{label}</span>,
            )
          : null,
        badge != null
          ? createSlotElement(
              slots?.badge ?? 'span',
              {
                ...mergeSlotProps<'span'>(
                  { className: `${navigationItemBadge} ${navigationItemClasses.badge}` },
                  badgeProps,
                ),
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
            ...mergeSlotProps<'span'>(
              { className: `${navigationItemBottomLabel} ${navigationItemClasses.bottomLabel}` },
              bottomLabelProps,
            ),
            'data-md3-navigation-bottom-label': '',
            'aria-hidden': true,
            'tabIndex': slots?.bottomLabel || bottomLabelProps?.tabIndex !== undefined ? -1 : undefined,
          },
          <span className={navigationItemBottomLabelContent}>{label}</span>,
        )}
    </>
  );
}
