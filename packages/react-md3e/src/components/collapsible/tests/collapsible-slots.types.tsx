import { createRef } from 'react';
import { Collapsible } from '../collapsible.component';
import type { CollapsibleProps, CollapsibleSlotProps, CollapsibleSlots } from '../collapsible.types';
import { Button } from '../../button/button.component';
import { collapsibleClasses, collapsibleTokens, type CollapsibleClassKey, type CollapsibleTokenKey } from '..';

export const slots: CollapsibleSlots = { root: 'section', wrapper: 'article', wrapperInner: 'section' };
export const slotProps: CollapsibleSlotProps = {
  root: (state) => ({
    'id': 'details',
    'data-open-state': state.open,
    'dir': 'rtl',
    'ref': createRef<HTMLDivElement>(),
  }),
  wrapper: (state) => ({ 'id': 'details-panel', 'aria-label': state.disabled ? 'Unavailable' : 'Details' }),
  wrapperInner: { className: 'details-content', onMouseEnter: (event) => event.currentTarget.focus() },
  trigger: (state) => ({
    'id': 'details-trigger',
    'data-kept': state.keepMounted,
    'ref': createRef<HTMLButtonElement>(),
  }),
};
export const composition = (
  <Collapsible trigger={<Button>Details</Button>} slots={slots} slotProps={slotProps} keepMounted>
    Content
  </Collapsible>
);
export const legacy = <Collapsible panelProps={{ ref: createRef<HTMLDivElement>(), id: 'legacy-panel' }} />;
export const nativeCustomization = (
  <Collapsible
    slotProps={{
      root: {
        className: collapsibleClasses.root,
        style: {
          [collapsibleTokens.overflow]: 'clip',
          [collapsibleTokens.heightTransition]: '180ms ease-out',
          [collapsibleTokens.opacityTransition]: '120ms linear',
        },
      },
    }}
  />
);
export const classKey: CollapsibleClassKey = 'trigger';
export const tokenKey: CollapsibleTokenKey = 'heightTransition';
// @ts-expect-error Stable class maps are readonly.
collapsibleClasses.root = 'replacement';
// @ts-expect-error Component token maps are readonly.
collapsibleTokens.overflow = '--replacement';
// @ts-expect-error Token keys are a finite documented union.
export const invalidTokenKey: CollapsibleTokenKey = 'height';
// @ts-expect-error Generic native attributes belong in the root slot.
export const nativeId: CollapsibleProps = { id: 'legacy' };
// @ts-expect-error Native classes belong in the root slot.
export const nativeClassName: CollapsibleProps = { className: 'legacy' };
// @ts-expect-error Native refs belong in the root slot.
export const nativeRef: CollapsibleProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native event handlers belong in the root slot.
export const nativeKeyDown: CollapsibleProps = { onKeyDown: () => {} };
// @ts-expect-error Raw ARIA attributes belong in the corresponding native slot.
export const nativeAria: CollapsibleProps = { 'aria-label': 'legacy' };
// @ts-expect-error The existing trigger element is the trigger replacement mechanism.
export const competingTrigger: CollapsibleSlots = { trigger: 'button' };
// @ts-expect-error There is no replaceable transition component.
export const inertTransition: CollapsibleSlots = { transition: 'div' };
// @ts-expect-error Wrapper contents remain component-owned.
export const replaceContent: CollapsibleSlotProps = { wrapperInner: { children: 'replace' } };
// @ts-expect-error Raw HTML cannot replace owned children.
export const rawHtml: CollapsibleSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'replace' } } };
