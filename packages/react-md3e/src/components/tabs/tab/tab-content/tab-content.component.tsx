'use client';

import { useLayoutEffect, useRef } from 'react';
import { useMergedRefs } from '../../../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../../internal/slots/resolve-slot-props';
import { SlotElement } from '../../../../internal/slots/slot-element.component';
import { revealTab } from '../../tabs-geometry';
import { tabContent, tabIcon, tabLabel, tabBadge } from '../../tabs.styles';
import type { TabOwnerState, TabSlotProps, TabSlots } from '../../tabs.types';
import { tabClasses } from '../tab.classes';

export function TabContent({
  ownerState,
  slots,
  slotProps,
}: {
  readonly ownerState: TabOwnerState;
  readonly slots: TabSlots | undefined;
  readonly slotProps: TabSlotProps | undefined;
}) {
  const { selected: active, label, icon, badge } = ownerState;
  const contentRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const contentProps = resolveSlotProps(slotProps?.content, ownerState);
  const iconProps = icon != null ? resolveSlotProps(slotProps?.icon, ownerState) : undefined;
  const labelProps = label != null ? resolveSlotProps(slotProps?.label, ownerState) : undefined;
  const badgeProps = badge != null ? resolveSlotProps(slotProps?.badge, ownerState) : undefined;
  const contentNativeRef = useMergedRefs(contentRef, contentProps?.ref);
  const labelNativeRef = useMergedRefs(labelRef, labelProps?.ref);
  const contentKey: unknown = Object.getOwnPropertyDescriptor(contentProps ?? {}, 'key')?.value;
  const labelKey: unknown = Object.getOwnPropertyDescriptor(labelProps ?? {}, 'key')?.value;

  useLayoutEffect(() => {
    const content = contentRef.current;
    const tab = content?.closest<HTMLElement>('[data-md3-tab]');
    const list = tab?.closest<HTMLElement>('[data-md3-tab-list]');
    const target = labelRef.current ?? content;

    if (active && tab && list && target) {
      const measure = () => {
        list.style.setProperty('--_md3-tab-label-width', `${Math.max(24, target.offsetWidth - 4)}px`);
      };
      const observer = new ResizeObserver(measure);

      measure();
      revealTab(tab);
      observer.observe(target);

      return () => observer.disconnect();
    }

    return undefined;
  }, [active, label, icon, slots?.content, slots?.label, contentKey, labelKey]);

  return (
    <SlotElement
      elementType={slots?.content ?? 'span'}
      nativeProps={{
        ...mergeSlotProps<'span'>({ className: `${tabContent} ${tabClasses.content}` }, contentProps),
        'ref': contentNativeRef,
        'data-md3-tab-content': '',
        'tabIndex': slots?.content || contentProps?.tabIndex !== undefined ? -1 : undefined,
      }}
    >
      {icon != null &&
        createSlotElement(
          slots?.icon ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: `${tabIcon} ${tabClasses.icon}` }, iconProps),
            'aria-hidden': true,
            'tabIndex': slots?.icon || iconProps?.tabIndex !== undefined ? -1 : undefined,
          },
          icon,
        )}
      {label != null && (
        <SlotElement
          elementType={slots?.label ?? 'span'}
          nativeProps={{
            ...mergeSlotProps<'span'>({ className: `${tabLabel} ${tabClasses.label}` }, labelProps),
            'ref': labelNativeRef,
            'data-md3-tab-label': '',
            'tabIndex': slots?.label || labelProps?.tabIndex !== undefined ? -1 : undefined,
          }}
        >
          {label}
        </SlotElement>
      )}
      {badge != null &&
        createSlotElement(
          slots?.badge ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: `${tabBadge} ${tabClasses.badge}` }, badgeProps),
            tabIndex: slots?.badge || badgeProps?.tabIndex !== undefined ? -1 : undefined,
          },
          badge,
        )}
    </SlotElement>
  );
}
