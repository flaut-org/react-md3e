'use client';

import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { useMergedRefs } from '../../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { SlotElement } from '../../../internal/slots/slot-element.component';
import { Menu } from '../../menu/menu.component';
import { IconButton } from '../../icon-button/icon-button.component';
import { ToolbarContext } from '../contexts/toolbar.context';
import { toolbarOverflowClasses } from './toolbar-overflow.classes';
import { distributeToolbarActions } from './toolbar-overflow.helpers';
import { toolbarOverflow } from './toolbar-overflow.styles';
import type { ToolbarOverflowOwnerState, ToolbarOverflowProps } from '../toolbar.types';

const moreIconPath = (
  <path d="M5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />
);

export function ToolbarOverflow({ actions, label, icon, slots, slotProps }: ToolbarOverflowProps) {
  const { orientation: contextOrientation, expanded } = useContext(ToolbarContext);
  const orientation = contextOrientation === 'vertical' ? 'vertical' : 'horizontal';
  const rootRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState<readonly string[]>(() =>
    actions.filter((action) => action.overflow === 'always').map((action) => action.id),
  );
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const finalFocusRef = useRef<HTMLElement | null>(null);
  const pendingFocus = useRef<HTMLElement | null>(null);
  const overflowedActionIds = actions.filter((action) => hidden.includes(action.id)).map((action) => action.id);
  const ownerState: ToolbarOverflowOwnerState = {
    actions,
    label,
    orientation,
    expanded,
    open: open && expanded && hidden.length > 0,
    overflowedActionIds,
    overflowCount: overflowedActionIds.length,
    hasCustomIcon: icon !== undefined,
  };
  const rootProps = mergeSlotProps<'div'>(
    { className: [toolbarOverflow, toolbarOverflowClasses.root, toolbarOverflowClasses[orientation]].join(' ') },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const triggerContainerProps = resolveSlotProps(slotProps?.triggerContainer, ownerState);
  const triggerProps = resolveSlotProps(slotProps?.trigger, ownerState);
  const { 'aria-labelledby': triggerLabelledBy, ...triggerNativeProps } = triggerProps ?? {};
  const iconProps = icon === undefined ? resolveSlotProps(slotProps?.icon, ownerState) : undefined;
  const mergedRef = useMergedRefs(rootRef, rootProps.ref);
  const mergedTriggerRef = useMergedRefs(triggerRef, triggerProps?.ref);
  const popupSlots = {
    ...(slots?.portal ? { root: slots.portal } : {}),
    ...(slots?.backdrop ? { backdrop: slots.backdrop } : {}),
    ...(slots?.positioner ? { positioner: slots.positioner } : {}),
    ...(slots?.paper ? { paper: slots.paper } : {}),
    ...(slots?.list ? { list: slots.list } : {}),
  };
  const portalProps = resolveSlotProps(slotProps?.portal, ownerState);
  const backdropProps = resolveSlotProps(slotProps?.backdrop, ownerState);
  const positionerProps = resolveSlotProps(slotProps?.positioner, ownerState);
  const paperProps = resolveSlotProps(slotProps?.paper, ownerState);
  const listProps = resolveSlotProps(slotProps?.list, ownerState);
  const popupSlotProps = {
    root: {
      ...portalProps,
      className: [toolbarOverflowClasses.portal, portalProps?.className].filter(Boolean).join(' '),
    },
    ...(backdropProps || slots?.backdrop
      ? {
          backdrop: {
            ...backdropProps,
            className: [toolbarOverflowClasses.backdrop, backdropProps?.className].filter(Boolean).join(' '),
          },
        }
      : {}),
    positioner: {
      ...positionerProps,
      className: [toolbarOverflowClasses.positioner, positionerProps?.className].filter(Boolean).join(' '),
    },
    paper: {
      ...paperProps,
      className: [toolbarOverflowClasses.paper, paperProps?.className].filter(Boolean).join(' '),
    },
    list: {
      ...listProps,
      className: [toolbarOverflowClasses.list, listProps?.className].filter(Boolean).join(' '),
    },
  };

  if (!label.trim()) {
    throw new TypeError('ToolbarOverflow requires a non-empty label.');
  }

  if (new Set(actions.map((action) => action.id)).size !== actions.length) {
    throw new TypeError('ToolbarOverflow action ids must be unique.');
  }

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const vertical = orientation === 'vertical';
    let frame = 0;
    const measure = () => {
      const nodes = [...root.querySelectorAll<HTMLElement>(':scope > [data-md3-toolbar-overflow-action]')];
      const gap = Number.parseFloat(getComputedStyle(root).gap) || 0;
      const extent = (element: HTMLElement) => {
        const rect = element.getBoundingClientRect();

        return vertical ? rect.height : rect.width;
      };
      const sizes = nodes.map(extent);
      const triggerSize = triggerRef.current ? extent(triggerRef.current) : 48;
      const naturalSize = sizes.reduce(
        (sum, size, index) => sum + (actions[index]?.overflow === 'always' ? 0 : size + gap),
        triggerSize,
      );
      const sizeValue = `${naturalSize}px`;

      if (root.style.getPropertyValue('--_toolbar-overflow-size') !== sizeValue) {
        root.style.setProperty('--_toolbar-overflow-size', sizeValue);
      }

      const available = vertical ? root.clientHeight : root.clientWidth;
      const next = distributeToolbarActions(actions, sizes, available, triggerSize, gap);
      const active = root.ownerDocument.activeElement;

      if (nodes.some((node, index) => next.includes(actions[index]?.id ?? '') && node.contains(active))) {
        pendingFocus.current = triggerRef.current;
      }

      const menuId = active
        ?.closest('[data-md3-toolbar-overflow-menu-item]')
        ?.getAttribute('data-md3-toolbar-overflow-menu-item');

      if (menuId && !next.includes(menuId)) {
        const returned = nodes[actions.findIndex((action) => action.id === menuId)];
        const target = returned?.querySelector<HTMLElement>('button, a[href], input, [tabindex]') ?? triggerRef.current;

        pendingFocus.current = target;
        finalFocusRef.current = target;
        setOpen(false);
      }

      setHidden((previous) =>
        previous.length === next.length && previous.every((id, index) => id === next[index]) ? previous : next,
      );
    };
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });

    observer.observe(root);

    for (const node of root.querySelectorAll<HTMLElement>(':scope > [data-md3-toolbar-overflow-action]')) {
      observer.observe(node);
    }

    measure();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [actions, orientation]);

  useLayoutEffect(() => {
    const pending = pendingFocus.current;

    if (pending) {
      pending.focus({ preventScroll: true });
      pendingFocus.current = null;
    }

    if (!expanded || hidden.length === 0) {
      const frame = requestAnimationFrame(() => setOpen(false));

      return () => cancelAnimationFrame(frame);
    }

    return undefined;
  }, [expanded, hidden]);

  return (
    <SlotElement
      elementType={slots?.root ?? 'div'}
      nativeProps={{
        ...rootProps,
        'ref': mergedRef,
        'data-md3-toolbar-overflow': '',
        'data-orientation': orientation,
      }}
    >
      {actions.map((action, actionIndex) => {
        const overflowed = hidden.includes(action.id);
        const actionProps = resolveSlotProps(slotProps?.action, { ...ownerState, action, actionIndex, overflowed });

        return (
          <SlotElement
            key={action.id}
            elementType={slots?.action ?? 'div'}
            nativeProps={{
              ...actionProps,
              'className': [
                toolbarOverflowClasses.action,
                overflowed && toolbarOverflowClasses.overflowed,
                actionProps?.className,
              ]
                .filter(Boolean)
                .join(' '),
              'data-md3-toolbar-overflow-action': action.id,
              'data-overflowed': overflowed,
              'inert': overflowed,
              'aria-hidden': overflowed || undefined,
            }}
          >
            {action.control}
          </SlotElement>
        );
      })}
      <SlotElement
        elementType={slots?.triggerContainer ?? 'div'}
        nativeProps={{
          ...triggerContainerProps,
          'className': [
            toolbarOverflowClasses.triggerContainer,
            hidden.length === 0 && toolbarOverflowClasses.empty,
            triggerContainerProps?.className,
          ]
            .filter(Boolean)
            .join(' '),
          'data-md3-toolbar-overflow-trigger': '',
          'data-empty': hidden.length === 0,
          'inert': hidden.length === 0,
        }}
      >
        <Menu
          trigger={
            <IconButton
              variant="standard"
              disabled={Boolean(triggerProps?.disabled)}
              {...(slots?.trigger ? { slots: { root: slots.trigger } } : {})}
              slotProps={{
                root: {
                  ...triggerNativeProps,
                  'className': [toolbarOverflowClasses.trigger, triggerNativeProps.className].filter(Boolean).join(' '),
                  'ref': mergedTriggerRef,
                  'type': 'button',
                  'aria-label': label,
                },
              }}
            >
              {icon === undefined ? (
                <SlotElement
                  elementType={slots?.icon ?? 'svg'}
                  nativeProps={{
                    ...iconProps,
                    'className': [toolbarOverflowClasses.icon, iconProps?.className].filter(Boolean).join(' '),
                    'viewBox': '0 0 24 24',
                    'aria-hidden': true,
                  }}
                >
                  {moreIconPath}
                </SlotElement>
              ) : (
                icon
              )}
            </IconButton>
          }
          slots={popupSlots}
          slotProps={popupSlotProps}
          open={ownerState.open}
          onOpenChange={(next) => {
            if (next) {
              finalFocusRef.current = triggerRef.current;
            }

            setOpen(next);
          }}
          finalFocus={finalFocusRef}
          placement={orientation === 'vertical' ? 'right-start' : 'top-end'}
          modal={false}
        >
          {actions
            .filter((action) => hidden.includes(action.id))
            .map((action) => {
              const menuItemProps = resolveSlotProps(slotProps?.menuItemContainer, {
                ...ownerState,
                action,
                actionIndex: actions.indexOf(action),
                overflowed: true,
              });

              return (
                <SlotElement
                  key={action.id}
                  elementType={slots?.menuItemContainer ?? 'div'}
                  nativeProps={{
                    ...menuItemProps,
                    'className': [toolbarOverflowClasses.menuItemContainer, menuItemProps?.className]
                      .filter(Boolean)
                      .join(' '),
                    'role': 'presentation',
                    'data-md3-toolbar-overflow-menu-item': action.id,
                  }}
                >
                  {action.menuItem}
                </SlotElement>
              );
            })}
        </Menu>
      </SlotElement>
    </SlotElement>
  );
}

registerSlotComponent(ToolbarOverflow, 'root');
