import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuDivider } from '../menu-divider.component';
import type { MenuDividerProps, MenuDividerSlotProps, MenuDividerSlots } from '../../menu.types';
import { menuDividerClasses } from '../menu-divider.classes';
import type { MenuDividerClassKey } from '../menu-divider.classes';
import { menuDividerTokens } from '../menu-divider.tokens';
import type { MenuDividerTokenKey } from '../menu-divider.tokens';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: MenuDividerSlots = { root: ForwardingRoot };
export const native: MenuDividerSlotProps = {
  root: (state) => ({
    'id': 'menu-boundary',
    'className': state.orientation,
    'style': { marginInline: 12, [menuDividerTokens.color]: 'rebeccapurple', [menuDividerTokens.thickness]: '2px' },
    'dir': 'rtl',
    'data-orientation-value': state.orientation,
    'ref': createRef<HTMLDivElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
};

export const divider = <MenuDivider slots={slots} slotProps={native} />;
export const semanticRoot = <MenuDivider slots={{ root: 'hr' }} />;
export const rootClass: 'md3e-MenuDivider-root' = menuDividerClasses.root;
export const thicknessToken: '--md-comp-menu-divider-thickness' = menuDividerTokens.thickness;
export const classKey: MenuDividerClassKey = 'root';
export const tokenKey: MenuDividerTokenKey = 'marginInline';
// @ts-expect-error Only the actual native separator is a public class target.
export const absentClassKey: MenuDividerClassKey = 'wrapper';
// @ts-expect-error MenuDivider does not own generic Divider inset variants.
export const absentTokenKey: MenuDividerTokenKey = 'insetSize';
// @ts-expect-error Semantic class literals are readonly.
menuDividerClasses.root = 'replacement';
// @ts-expect-error Public token names are readonly.
menuDividerTokens.thickness = '--custom-thickness';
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
