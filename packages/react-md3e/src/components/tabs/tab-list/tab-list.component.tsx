'use client';

import { useDirection } from '@base-ui/react/direction-provider';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { tabList, tabIndicator } from '../tabs.styles';
import type { TabListOwnerState, TabListProps } from '../tabs.types';
import { tabListClasses } from './tab-list.classes';

export function TabList({
  scrollable = false,
  selectionFollowsFocus = false,
  loopFocus = true,
  children,
  slots,
  slotProps,
}: TabListProps) {
  // Mirroring moves tabs without triggering Base UI's resize observer. Subscribe so the indicator remeasures.
  useDirection();

  const ownerState: TabListOwnerState = {
    children,
    scrollable,
    selectionFollowsFocus,
    loopFocus,
    orientation: 'horizontal',
  };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const scrollerProps = resolveSlotProps(slotProps?.scroller, ownerState);
  const listProps = resolveSlotProps(slotProps?.list, ownerState);
  const className = `${tabList} ${tabListClasses.root} ${tabListClasses.scroller} ${tabListClasses.list}${scrollable ? ` ${tabListClasses.scrollable}` : ''}`;
  const nativeProps = mergeSlotProps<'div'>(
    mergeSlotProps<'div'>(mergeSlotProps<'div'>({ className }, rootProps), scrollerProps),
    listProps,
  );
  const ref = mergeSlotRefs(mergeSlotRefs(rootProps?.ref, scrollerProps?.ref), listProps?.ref);
  const replacements = [slots?.root, slots?.scroller, slots?.list].filter((element) => element !== undefined);
  const Root = replacements[0] ?? 'div';

  if (replacements.some((element) => element !== Root)) {
    throw new TypeError('TabList root, scroller and list are aliases of one native element; use one replacement.');
  }

  if (!nativeProps['aria-label']?.trim() && !nativeProps['aria-labelledby']?.trim()) {
    throw new TypeError('TabList requires a non-empty aria-label or aria-labelledby in slotProps.root/list/scroller.');
  }

  return (
    <BaseTabs.List
      {...nativeProps}
      ref={ref}
      role="tablist"
      aria-orientation={undefined}
      data-md3-tab-list=""
      data-scrollable={scrollable}
      activateOnFocus={selectionFollowsFocus}
      loopFocus={loopFocus}
      render={(primitiveProps) =>
        createSlotElement(Root, {
          ...primitiveProps,
          'role': 'tablist',
          'aria-orientation': undefined,
          'data-md3-tab-list': '',
          'data-scrollable': scrollable,
          'data-orientation': 'horizontal',
        })
      }
    >
      {children}
      <BaseTabs.Indicator
        className={`${tabIndicator} ${tabListClasses.indicator}`}
        data-md3-tab-indicator=""
        render={(primitiveProps, state) => {
          const indicatorProps = resolveSlotProps(slotProps?.indicator, {
            ...ownerState,
            activeTabPosition: state.activeTabPosition,
            activeTabSize: state.activeTabSize,
          });
          const merged = mergeSlotProps<'span'>(primitiveProps, indicatorProps);

          return createSlotElement(slots?.indicator ?? 'span', {
            ...merged,
            'ref': mergeSlotRefs(primitiveProps.ref, indicatorProps?.ref),
            'role': 'presentation',
            'aria-hidden': true,
            'hidden': primitiveProps.hidden,
            'style': { ...merged.style, ...primitiveProps.style },
            'tabIndex': indicatorProps?.tabIndex !== undefined ? -1 : undefined,
            'data-md3-tab-indicator': '',
            'data-orientation': 'horizontal',
            'suppressHydrationWarning': primitiveProps.suppressHydrationWarning,
          });
        }}
      />
    </BaseTabs.List>
  );
}

registerSlotComponent(TabList);
