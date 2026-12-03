import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuDivider } from '../menu-divider.component';
import type { MenuDividerProps, MenuDividerSlotProps, MenuDividerSlots } from '../../menu.types';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: MenuDividerSlots = { root: ForwardingRoot };
export const native: MenuDividerSlotProps = {
  root: (state) => ({
    'id': 'menu-boundary',
    'className': state.orientation,
    'style': { marginInline: 12 },
    'dir': 'rtl',
    'data-orientation-value': state.orientation,
    'ref': createRef<HTMLDivElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
};

export const divider = <MenuDivider slots={slots} slotProps={native} />;
export const semanticRoot = <MenuDivider slots={{ root: 'hr' }} />;
// @ts-expect-error Generic native attributes belong in slotProps.root.
export const topLevelId: MenuDividerProps = { id: 'legacy' };
// @ts-expect-error Generic native styling belongs in slotProps.root.
export const topLevelClass: MenuDividerProps = { className: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const topLevelRef: MenuDividerProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic events belong in slotProps.root.
export const topLevelClick: MenuDividerProps = { onClick: () => {} };
// @ts-expect-error Divider content is not a supported menu-divider feature.
export const content: MenuDividerProps = { children: 'Text' };
// @ts-expect-error Only the existing root is replaceable.
export const absentWrapper: MenuDividerSlots = { wrapper: 'span' };
// @ts-expect-error Slot content remains owned by the component.
export const replacedChildren: MenuDividerSlotProps = { root: { children: 'Text' } };
// @ts-expect-error Raw HTML is excluded from native slot props.
export const rawHtml: MenuDividerSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Text' } } };
