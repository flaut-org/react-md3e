'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { tabPanel } from '../tabs.styles';
import type { TabPanelOwnerState, TabPanelProps } from '../tabs.types';
import { tabPanelClasses } from './tab-panel.classes';

export function TabPanel({ value, children, keepMounted = false, slots, slotProps }: TabPanelProps) {
  return (
    <BaseTabs.Panel
      value={value}
      keepMounted={keepMounted}
      className={`${tabPanel} ${tabPanelClasses.root}`}
      render={(attributes, state) => {
        const nativeProps = attributes as SlotProps<'div'>;
        const ownerState: TabPanelOwnerState = {
          value,
          children,
          keepMounted,
          hidden: state.hidden,
          orientation: state.orientation,
          activationDirection: state.tabActivationDirection,
          transitionStatus: state.transitionStatus,
        };
        const rootProps = resolveSlotProps(slotProps?.root, ownerState);

        if (rootProps?.id !== undefined) {
          throw new TypeError(
            'TabPanel owns its generated root ID for tab association. Use data-testid, ref, or an ID on a child element.',
          );
        }

        return createSlotElement(
          slots?.root ?? 'div',
          {
            ...mergeSlotProps<'div'>(attributes, rootProps),
            'ref': mergeSlotRefs(attributes.ref, rootProps?.ref),
            'id': attributes.id,
            'role': attributes.role,
            'hidden': attributes.hidden,
            'inert': attributes.inert,
            'tabIndex': attributes.tabIndex,
            'aria-labelledby':
              rootProps?.['aria-labelledby'] ??
              (rootProps?.['aria-label'] !== undefined ? undefined : attributes['aria-labelledby']),
            'data-orientation': nativeProps['data-orientation'],
            'data-activation-direction': nativeProps['data-activation-direction'],
            'data-hidden': nativeProps['data-hidden'],
            'data-index': nativeProps['data-index'],
            'data-starting-style': nativeProps['data-starting-style'],
            'data-ending-style': nativeProps['data-ending-style'],
          },
          attributes.children,
        );
      }}
    >
      {children}
    </BaseTabs.Panel>
  );
}

registerSlotComponent(TabPanel, 'root');
