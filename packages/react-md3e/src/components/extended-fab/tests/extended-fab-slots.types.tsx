import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ExtendedFab } from '../extended-fab.component';
import { extendedFabClasses, extendedFabTokens } from '..';
import type { ExtendedFabClassKey, ExtendedFabTokenKey } from '..';
import type {
  ExtendedFabProps,
  ExtendedFabLinkProps,
  ExtendedFabSlots,
  ExtendedFabSlotProps,
} from '../extended-fab.types';

function Root(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const replacements: ExtendedFabSlots = { root: Root, icon: 'span', label: 'span' };
export const parts: ExtendedFabSlotProps = {
  root: (state) => ({
    'aria-label': `Compose ${state.size}`,
    'id': 'compose-action',
    'ref': createRef<HTMLButtonElement>(),
    'type': 'submit',
    'name': 'intent',
    'value': 'compose',
    'form': 'editor',
    'className': 'compose-action',
    'style': { marginInlineEnd: 16 },
    'onClick': (event) => event.currentTarget.focus(),
    'data-extended-state': state.extended,
  }),
  icon: (state) => ({ title: state.color, ref: createRef<HTMLSpanElement>() }),
  label: (state) => ({ 'data-label-state': state.extended, 'ref': createRef<HTMLSpanElement>() }),
};
export const button = (
  <ExtendedFab startIcon="+" slots={replacements} slotProps={parts}>
    Compose
  </ExtendedFab>
);
export const collapsed = (
  <ExtendedFab extended={false} startIcon="+">
    Compose
  </ExtendedFab>
);
export const namedComplex = (
  <ExtendedFab extended={false} startIcon="+" slotProps={{ root: { 'aria-label': 'Compose' } }}>
    <strong>Compose</strong>
  </ExtendedFab>
);
export const link: ExtendedFabLinkProps = {
  href: '/compose',
  children: 'Compose',
  slotProps: { root: { target: '_blank', rel: 'noopener', ref: createRef<HTMLAnchorElement>() } },
};
export const linkButton = <ExtendedFab {...link} />;
// @ts-expect-error Native ids belong in slotProps.root.
export const oldId: ExtendedFabProps = { children: 'Compose', id: 'legacy' };
// @ts-expect-error Native class names belong in slotProps.root.
export const oldClass: ExtendedFabProps = { children: 'Compose', className: 'legacy' };
// @ts-expect-error Native DOM handlers belong in slotProps.root.
export const oldClick: ExtendedFabProps = { children: 'Compose', onClick: () => {} };
// @ts-expect-error Native refs belong in slotProps.root.
export const oldRef: ExtendedFabProps = { children: 'Compose', ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Native naming belongs in slotProps.root.
export const oldName: ExtendedFabProps = { 'children': 'Compose', 'aria-label': 'Compose' };
// @ts-expect-error Collapsed ExtendedFab requires an icon.
export const missingIcon: ExtendedFabProps = { children: 'Compose', extended: false };
// @ts-expect-error ExtendedFab has no toggle selection feature.
export const selected: ExtendedFabProps = { children: 'Compose', selected: true };
// @ts-expect-error Root ARIA cannot enable an absent toggle feature.
export const pressed: ExtendedFabSlotProps = { root: { 'aria-pressed': true } };
// @ts-expect-error ExtendedFab owns the label content.
export const labelChildren: ExtendedFabSlotProps = { label: { children: 'Other' } };
// @ts-expect-error No absent loading slot exists.
export const absentSlot: ExtendedFabSlots = { loadingIndicator: 'span' };

export const classKey: ExtendedFabClassKey = 'collapsed';
export const tokenKey: ExtendedFabTokenKey = 'collapsedContentGap';
export const rootClass: 'md3e-ExtendedFab-root' = extendedFabClasses.root;
export const paddingToken: '--md-comp-extended-fab-padding-inline' = extendedFabTokens.paddingInline;
export const customized = (
  <ExtendedFab
    startIcon="+"
    slotProps={{
      root: {
        className: 'compose-action',
        style: {
          [extendedFabTokens.minWidth]: '72px',
          [extendedFabTokens.paddingInline]: '20px',
          [extendedFabTokens.contentGap]: '10px',
          [extendedFabTokens.collapsedContentGap]: '0px',
        },
      },
      label: { style: { [extendedFabTokens.labelFontSize]: '1.25rem', [extendedFabTokens.labelFontWeight]: 600 } },
    }}
  >
    Compose
  </ExtendedFab>
);
// @ts-expect-error Class maps retain literal readonly values.
extendedFabClasses.root = 'other-root';
// @ts-expect-error Token maps retain literal readonly values.
extendedFabTokens.paddingInline = '--other-padding';
// @ts-expect-error Browser focus is CSS-owned, not a mirrored render-state class.
export const focusClass: ExtendedFabClassKey = 'focused';
// @ts-expect-error Root appearance is delegated to the shared FAB skin.
export const duplicateSkinToken: ExtendedFabTokenKey = 'containerColor';
