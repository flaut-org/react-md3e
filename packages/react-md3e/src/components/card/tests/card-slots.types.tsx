import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Card } from '../card.component';
import type { CardOwnerState, CardProps, CardSlotProps, CardSlots } from '../card.types';

function Article(props: ComponentPropsWithRef<'article'>) {
  return <article {...props} />;
}

export const slots: CardSlots<'article'> = { root: Article };
export const props: CardSlotProps<'article'> = {
  root: (state) => ({
    'id': state.dragged ? 'dragging-card' : 'resting-card',
    'data-variant': state.variant,
    'className': `shape-${state.shape}`,
    'style': { padding: 12 },
    'dir': 'rtl',
    'ref': createRef<HTMLElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
};
export const card = (
  <Card component="article" variant="elevated" shape="large" dragged slots={slots} slotProps={props}>
    Trip details
  </Card>
);
export const defaultState: CardOwnerState = { component: 'div', variant: 'filled', shape: 'medium', dragged: false };
export const defaultRef = <Card slotProps={{ root: { ref: createRef<HTMLDivElement>() } }} />;
// @ts-expect-error A native root id belongs in slotProps.root.
export const nativeId: CardProps = { id: 'legacy' };
// @ts-expect-error Native root classes belong in slotProps.root.
export const nativeClassName: CardProps = { className: 'legacy' };
// @ts-expect-error Native root styles belong in slotProps.root.
export const nativeStyle: CardProps = { style: { padding: 12 } };
// @ts-expect-error Native root refs belong in slotProps.root.
export const nativeRef: CardProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native events belong in slotProps.root.
export const nativeEvent: CardProps = { onClick: () => {} };
// @ts-expect-error Native ARIA belongs in slotProps.root.
export const nativeAria: CardProps = { 'aria-label': 'Card' };
// @ts-expect-error Card controls its surface elevation through variant.
export const ownElevation: CardProps = { elevation: 3 };
// @ts-expect-error Card controls its content through top-level children.
export const slotChildren: CardSlotProps = { root: { children: 'Replacement' } };
// @ts-expect-error No interior paper wrapper is introduced for Card.
export const nonexistentSlot: CardSlots = { paper: 'div' };
// @ts-expect-error Default div refs retain the matching native element type.
export const wrongRef: CardSlotProps = { root: { ref: createRef<HTMLButtonElement>() } };
