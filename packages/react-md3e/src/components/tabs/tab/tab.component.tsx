'use client';

import { useContext } from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { FocusEvent, MouseEvent } from 'react';
import { PanelIdsContext } from '../panel-ids.context';
import { useRipple } from '../../../internal/hooks/use-ripple.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { revealTab } from '../tabs-geometry';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { tabRoot, tabFocusRing } from '../tabs.styles';
import { TabContent } from './tab-content/tab-content.component';
import type { TabOwnerState, TabProps } from '../tabs.types';
import { tabClasses } from './tab.classes';

export function Tab({
  value,
  label,
  icon,
  iconPosition,
  badge,
  disabled = false,
  disableRipple = false,
  children,
  slots,
  slotProps,
}: TabProps) {
  const { ref: rippleRef, handlers } = useRipple(disabled || disableRipple);
  const panelId = useContext(PanelIdsContext).get(value);
  const text = label ?? children;
  const rootValue = slotProps?.root;
  const staticRootProps = typeof rootValue === 'function' ? undefined : rootValue;

  return (
    <BaseTabs.Tab
      {...handlers}
      id={staticRootProps?.id}
      value={value}
      disabled={disabled}
      type="button"
      className={tabRoot}
      data-md3-tab=""
      data-with-icon={icon != null}
      data-with-label={text != null}
      data-icon-position={iconPosition}
      render={(nativeProps, state) => {
        const ownerState: TabOwnerState = {
          value,
          children,
          label: text,
          icon,
          iconPosition,
          badge,
          disabled: state.disabled,
          disableRipple,
          selected: state.active,
          orientation: 'horizontal',
        };
        const rootProps = resolveSlotProps(rootValue, ownerState);
        const rippleProps = resolveSlotProps(slotProps?.ripple, ownerState);
        const focusRingProps = resolveSlotProps(slotProps?.focusRing, ownerState);
        const rootClassName = [
          nativeProps.className,
          tabClasses.root,
          state.active && tabClasses.selected,
          state.disabled && tabClasses.disabled,
          icon != null && tabClasses.withIcon,
          text != null && tabClasses.withLabel,
          iconPosition === 'top' && tabClasses.iconPositionTop,
          iconPosition === 'start' && tabClasses.iconPositionStart,
        ]
          .filter(Boolean)
          .join(' ');
        const mergedRoot = mergeSlotProps<'button'>({ ...nativeProps, className: rootClassName }, rootProps);

        if (typeof rootValue === 'function' && rootProps?.id !== undefined) {
          throw new TypeError(
            'Tab root callback cannot set id. Supply a static slotProps.root object to register an id.',
          );
        }

        if (text == null && !rootProps?.['aria-label']?.trim() && !rootProps?.['aria-labelledby']?.trim()) {
          throw new TypeError('An icon-only Tab requires a non-empty aria-label or aria-labelledby in slotProps.root.');
        }

        return createSlotElement(
          slots?.root ?? 'button',
          {
            ...mergedRoot,
            'id': nativeProps.id,
            'ref': mergeSlotRefs(nativeProps.ref, rootProps?.ref),
            'role': 'tab',
            'type': 'button',
            'tabIndex': nativeProps.tabIndex,
            'disabled': 'disabled' in nativeProps ? nativeProps.disabled : undefined,
            'aria-selected': state.active,
            'aria-disabled': nativeProps['aria-disabled'],
            'aria-controls':
              rootProps?.['aria-controls'] ??
              (nativeProps['aria-controls'] ? (panelId ?? nativeProps['aria-controls']) : undefined),
            'data-md3-tab': '',
            'data-with-icon': icon != null,
            'data-with-label': text != null,
            'data-icon-position': iconPosition,
            'data-disabled': state.disabled ? '' : undefined,
            'data-active': state.active ? '' : undefined,
            'data-orientation': 'horizontal',
            'onClick': (event: MouseEvent<HTMLButtonElement>) => {
              rootProps?.onClick?.(event);

              if (!event.defaultPrevented) {
                nativeProps.onClick?.(event);
              }
            },
            'onFocus': (event: FocusEvent<HTMLButtonElement>) => {
              rootProps?.onFocus?.(event);
              revealTab(event.currentTarget);

              if (!event.defaultPrevented) {
                nativeProps.onFocus?.(event);
              }
            },
          },
          createSlotElement(slots?.ripple ?? 'span', {
            ...mergeSlotProps<'span'>({ className: `${rippleSurface} ${tabClasses.ripple}` }, rippleProps),
            'ref': mergeSlotRefs(rippleRef, rippleProps?.ref),
            'aria-hidden': true,
            'tabIndex': slots?.ripple || rippleProps?.tabIndex !== undefined ? -1 : undefined,
          }),
          createSlotElement(slots?.focusRing ?? 'span', {
            ...mergeSlotProps<'span'>({ className: `${tabFocusRing} ${tabClasses.focusRing}` }, focusRingProps),
            'data-md3-tab-focus-ring': '',
            'aria-hidden': true,
            'tabIndex': slots?.focusRing || focusRingProps?.tabIndex !== undefined ? -1 : undefined,
          }),
          <TabContent ownerState={ownerState} slots={slots} slotProps={slotProps} />,
        );
      }}
    />
  );
}

registerSlotComponent(Tab);
