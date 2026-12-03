import { createRef } from 'react';
import { CardActionArea } from '../card-action-area.component';
import type { CardActionAreaProps, CardActionAreaSlotProps, CardActionAreaSlots } from '../card-action-area.types';

export const slots: CardActionAreaSlots = { root: 'button', ripple: 'span' };
export const buttonProps: CardActionAreaSlotProps = {
  root: (state) => ({
    'id': 'open-trip',
    'className': state.disabled ? 'unavailable' : 'available',
    'style': { minHeight: 56 },
    'type': 'submit',
    'form': 'trip-form',
    'name': 'action',
    'value': 'open',
    'aria-label': 'Open trip',
    'dir': 'rtl',
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.currentTarget.disabled,
  }),
  ripple: (state) => ({ 'data-ripple-disabled': state.disableRipple, 'ref': createRef<HTMLSpanElement>() }),
};
export const button = (
  <CardActionArea slots={slots} slotProps={buttonProps}>
    Open trip
  </CardActionArea>
);
export const link = (
  <CardActionArea
    href="/trips/one"
    slotProps={{
      root: (state) => ({
        'target': '_blank',
        'rel': 'noopener',
        'download': 'trip',
        'data-href': state.href,
        'ref': createRef<HTMLAnchorElement>(),
        'onClick': (event) => event.currentTarget.href,
      }),
    }}
  >
    Trip details
  </CardActionArea>
);
// @ts-expect-error Native className belongs in slotProps.root.
export const legacyClass: CardActionAreaProps = { className: 'legacy' };
// @ts-expect-error Native style belongs in slotProps.root.
export const legacyStyle: CardActionAreaProps = { style: { padding: 10 } };
// @ts-expect-error Native events belong in slotProps.root.
export const legacyClick: CardActionAreaProps = { onClick: () => {} };
// @ts-expect-error Native root refs belong in slotProps.root.
export const legacyRef: CardActionAreaProps = { ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Native IDs belong in slotProps.root.
export const legacyId: CardActionAreaProps = { id: 'legacy' };
// @ts-expect-error Native ARIA belongs in slotProps.root.
export const legacyAria: CardActionAreaProps = { 'aria-label': 'Legacy' };
// @ts-expect-error Native button type belongs in slotProps.root.
export const legacyType: CardActionAreaProps = { type: 'submit' };
// @ts-expect-error Native anchor target belongs in slotProps.root.
export const legacyTarget: CardActionAreaProps = { href: '/trip', target: '_blank' };
// @ts-expect-error Button-mode root props do not inherit anchor destinations.
export const invalidButtonDestination: CardActionAreaSlotProps = { root: { href: '/trip' } };
// @ts-expect-error Root content remains owned by CardActionArea.
export const replacedChildren: CardActionAreaSlotProps = { root: { children: 'Replacement' } };
// @ts-expect-error Ripple content remains owned by CardActionArea.
export const replacedRipple: CardActionAreaSlotProps = { ripple: { children: 'Replacement' } };
// @ts-expect-error Raw HTML cannot replace owned content.
export const rawContent: CardActionAreaSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Replacement' } } };
// @ts-expect-error Focus highlight is a CSS pseudo-element, not an inert replacement slot.
export const absentHighlight: CardActionAreaSlots = { focusHighlight: 'span' };
