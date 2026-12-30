'use client';

import { useCallback, useState } from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { PanelIdsContext, RegisterPanelContext } from './panel-ids.context';
import { useInheritedDirection } from '../../internal/hooks/use-inherited-direction.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { tabsClasses } from './tabs.classes';
import { tabsRoot } from './tabs.styles';
import type { TabsOwnerState, TabsProps, TabValue } from './tabs.types';

export function Tabs({ variant = 'primary', value, defaultValue, onChange, children, slots, slotProps }: TabsProps) {
  const [panelIds, setPanelIds] = useState(() => new Map<TabValue, string>());
  const registerPanel = useCallback((key: TabValue, id: string) => {
    setPanelIds((previous) => new Map(previous).set(key, id));

    return () => {
      setPanelIds((previous) => {
        const next = new Map(previous);

        next.delete(key);

        return next;
      });
    };
  }, []);
  const ownerState: TabsOwnerState = { variant, value, defaultValue, onChange, children, orientation: 'horizontal' };
  const rootProps = mergeSlotProps<'div'>(
    { className: `${tabsRoot} ${tabsClasses.root} ${tabsClasses[variant]}` },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const { anchorRef, direction } = useInheritedDirection(rootProps.dir);

  return (
    <DirectionProvider direction={direction === 'rtl' ? 'rtl' : 'ltr'}>
      <BaseTabs.Root
        {...rootProps}
        value={value}
        defaultValue={defaultValue}
        orientation="horizontal"
        data-md3-tabs=""
        data-variant={variant}
        onValueChange={(next: string | number | null, details) => {
          const prevented = details.event.defaultPrevented;
          const result = onChange?.(details.event, next);

          if (result === false || (!prevented && details.event.defaultPrevented)) {
            details.cancel();
          }
        }}
        render={(primitiveProps) =>
          createSlotElement(slots?.root ?? 'div', {
            ...primitiveProps,
            'data-md3-tabs': '',
            'data-variant': variant,
            'data-orientation': 'horizontal',
          })
        }
      >
        <span hidden ref={anchorRef} />
        <RegisterPanelContext value={registerPanel}>
          <PanelIdsContext value={panelIds}>{children}</PanelIdsContext>
        </RegisterPanelContext>
      </BaseTabs.Root>
    </DirectionProvider>
  );
}

registerSlotComponent(Tabs);
