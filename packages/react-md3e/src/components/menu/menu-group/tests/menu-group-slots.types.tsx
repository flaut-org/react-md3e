import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuGroup } from '../menu-group.component';
import type { MenuGroupProps, MenuGroupSlotProps, MenuGroupSlots } from '../../menu.types';
import { menuGroupClasses } from '../menu-group.classes';
import type { MenuGroupClassKey } from '../menu-group.classes';
import { menuGroupTokens } from '../menu-group.tokens';
import type { MenuGroupTokenKey } from '../menu-group.tokens';

function ForwardRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: MenuGroupSlots = { root: ForwardRoot, label: 'div' };
export const slotProps: MenuGroupSlotProps = {
  root: (state) => ({
    'aria-label': typeof state.label === 'string' ? state.label : 'Options',
    'data-has-content': state.children != null,
    'className': 'consumer-root',
    'style': { padding: 8, [menuGroupTokens.gap]: '6px', [menuGroupTokens.groupedOuterShape]: '24px' },
    'ref': createRef<HTMLDivElement>(),
    'onKeyDown': (event) => event.currentTarget.getAttribute('role'),
  }),
  label: {
    id: 'caption',
    className: menuGroupClasses.label,
    style: { [menuGroupTokens.labelFontSize]: '13px' },
    ref: createRef<HTMLDivElement>(),
  },
};
export const group = (
  <MenuGroup label="Actions" slots={slots} slotProps={slotProps}>
    Children
  </MenuGroup>
);
export const own: MenuGroupProps = { label: 'Caption', children: 'Content' };
export const classKey: MenuGroupClassKey = 'label';
export const tokenKey: MenuGroupTokenKey = 'groupedOuterShape';

// @ts-expect-error Only documented native class keys are public.
export const invalidClassKey: MenuGroupClassKey = 'paper';
// @ts-expect-error A group does not own a popup elevation token.
export const invalidTokenKey: MenuGroupTokenKey = 'elevation';

// @ts-expect-error Native attributes belong in slotProps.root.
export const oldId: MenuGroupProps = { id: 'legacy' };
// @ts-expect-error Native class names belong in slotProps.root.
export const oldClassName: MenuGroupProps = { className: 'legacy' };
// @ts-expect-error Generic DOM events belong in slotProps.root.
export const oldHandler: MenuGroupProps = { onClick: () => {} };
// @ts-expect-error Generic ARIA attributes belong in slotProps.root.
export const oldName: MenuGroupProps = { 'aria-label': 'legacy' };
// @ts-expect-error There is no catch-all native index at component level.
export const oldData: MenuGroupProps = { 'data-testid': 'legacy' };
// @ts-expect-error Root refs belong in slotProps.root.
export const oldRef: MenuGroupProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Label content belongs to the owner's own label prop.
export const replacedLabel: MenuGroupSlotProps = { label: { children: 'wrong' } };
// @ts-expect-error Raw HTML cannot replace owner-rendered content.
export const rawHtml: MenuGroupSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'wrong' } } };
// @ts-expect-error Groups do not own a paper or transition slot.
export const missingSlot: MenuGroupSlots = { paper: 'div' };
