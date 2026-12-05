import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Fab } from '../fab.component';
import { fabClasses } from '../fab.classes';
import type { FabClassKey } from '../fab.classes';
import { fabTokens } from '../fab.tokens';
import type { FabTokenKey } from '../fab.tokens';
import type { FabLinkProps, FabProps, FabSlotProps, FabSlots } from '../fab.types';

const named = { children: '+', slotProps: { root: { 'aria-label': 'Create' } } };

function ForwardingButton(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const slots: FabSlots = { root: ForwardingButton, icon: 'span' };
export const slotProps: FabSlotProps = {
  root: (state) => ({
    'aria-label': `Create ${state.size}`,
    'data-color': state.color,
    'style': { marginInlineEnd: state.lowered ? 8 : 0 },
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.currentTarget.focus(),
    'type': 'submit',
    'name': 'intent',
    'value': 'create',
  }),
  icon: (state) => ({
    'data-disabled': state.disabled,
    'className': 'custom-icon',
    'ref': createRef<HTMLSpanElement>(),
  }),
};
export const button = <Fab {...named} slots={slots} slotProps={slotProps} />;
export const link: FabLinkProps = {
  href: '/create',
  children: '+',
  slotProps: {
    root: {
      'aria-labelledby': 'create-label',
      'target': '_blank',
      'rel': 'noopener',
      'ref': createRef<HTMLAnchorElement>(),
    },
  },
};
export const navigation = <Fab {...link} />;
// @ts-expect-error Native ids belong in slotProps.root.
export const legacyId: FabProps = { ...named, id: 'legacy' };
// @ts-expect-error Native class names belong in slotProps.root.
export const legacyClass: FabProps = { ...named, className: 'legacy' };
// @ts-expect-error Native click handlers belong in slotProps.root.
export const legacyClick: FabProps = { ...named, onClick: () => {} };
// @ts-expect-error Native refs belong in slotProps.root.
export const legacyRef: FabProps = { ...named, ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Native ARIA naming belongs in slotProps.root.
export const legacyAria: FabProps = { ...named, 'aria-label': 'Create' };
// @ts-expect-error Icon-only actions require a named root slot.
export const missingName: FabProps = { children: '+' };
// @ts-expect-error A supplied root still needs an accessible name.
export const unnamedRoot: FabProps = { children: '+', slotProps: { root: {} } };
// @ts-expect-error Fab is not a selectable toggle.
export const selected: FabProps = { ...named, selected: true };
// @ts-expect-error Native root aria-pressed cannot make a Fab a toggle.
export const pressed: FabSlotProps = { root: { 'aria-label': 'Create', 'aria-pressed': true } };
// @ts-expect-error No absent label or loading part is exposed.
export const phantom: FabSlots = { label: 'span' };
// @ts-expect-error The component owns icon content.
export const iconChildren: FabSlotProps = { root: named.slotProps.root, icon: { children: 'other' } };

export const cssClassKey: FabClassKey = 'sizeMedium';
export const cssTokenKey: FabTokenKey = 'loweredHoverElevation';
export const cssTokenName: '--md-comp-fab-container-size' = fabTokens.containerSize;
export const customized = (
  <Fab
    {...named}
    slotProps={{
      root: {
        'aria-label': 'Create',
        'className': fabClasses.root,
        'style': {
          [fabTokens.containerSize]: '68px',
          [fabTokens.iconSize]: '30px',
          [fabTokens.color]: 'rebeccapurple',
          [fabTokens.disabledElevation]: 'none',
        },
      },
      icon: { className: fabClasses.icon, style: { color: 'inherit' } },
    }}
  />
);
// @ts-expect-error Public token maps retain readonly literal properties.
fabTokens.containerSize = '--md-comp-fab-different-size';
// @ts-expect-error Browser focus state is CSS-owned, not a speculative class key.
export const focusedClass: FabClassKey = 'focused';
// @ts-expect-error Unimplemented controls are not exposed as token keys.
export const phantomToken: FabTokenKey = 'placement';
