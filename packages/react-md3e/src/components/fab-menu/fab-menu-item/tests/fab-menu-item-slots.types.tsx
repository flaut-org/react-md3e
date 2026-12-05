import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { FabMenuItem } from '../fab-menu-item.component';
import { fabMenuItemClasses, fabMenuItemTokens } from '../..';
import type { FabMenuItemClassKey, FabMenuItemTokenKey } from '../..';
import type {
  FabMenuItemOwnerState,
  FabMenuItemProps,
  FabMenuItemSlots,
  FabMenuItemSlotProps,
} from '../../fab-menu.types';

function Root(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const replacements = {
  root: Root,
  fab: Root,
  content: 'span',
  leadingIcon: 'i',
  label: 'strong',
} satisfies FabMenuItemSlots;

export const decorations = {
  root: (state: FabMenuItemOwnerState) => ({
    'id': 'document-action',
    'ref': createRef<HTMLElement>(),
    'dir': 'rtl',
    'className': state.disabled ? 'unavailable' : 'available',
    'style': { paddingInline: 24 },
    'data-close-icon': state.icon === '+',
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
  fab: { 'aria-describedby': 'document-help', 'ref': createRef<HTMLAnchorElement>() },
  content: (state) => ({ title: state.textValue ?? 'Document' }),
  leadingIcon: (state) => ({ 'data-disabled': state.disabled }),
  label: { id: 'document-label', ref: createRef<HTMLSpanElement>() },
} satisfies FabMenuItemSlotProps;

export const action = (
  <FabMenuItem
    icon="+"
    href="/documents/new"
    target="_blank"
    rel="noopener"
    download="document.txt"
    disabled={false}
    disableRipple
    textValue="New document"
    slots={replacements}
    slotProps={decorations}
    onClick={(event) => {
      event.preventDefault();

      return false;
    }}
  >
    Document
  </FabMenuItem>
);

// @ts-expect-error Native ids belong in the root slot.
export const nativeId: FabMenuItemProps = { children: 'Document', id: 'old-id' };
// @ts-expect-error Native styling belongs in the root slot.
export const nativeStyle: FabMenuItemProps = { children: 'Document', style: { color: 'red' } };
// @ts-expect-error Native classes belong in the root slot.
export const nativeClass: FabMenuItemProps = { children: 'Document', className: 'old-class' };
// @ts-expect-error Native refs belong in the root slot.
export const nativeRef: FabMenuItemProps = { children: 'Document', ref: createRef<HTMLElement>() };
// @ts-expect-error Native generic keyboard handlers belong in the root slot.
export const nativeEvent: FabMenuItemProps = { children: 'Document', onKeyDown: () => {} };
// @ts-expect-error Native ARIA props belong in the root slot.
export const nativeAria: FabMenuItemProps = { 'children': 'Document', 'aria-label': 'Document' };
// @ts-expect-error No native catch-all is exposed on the own props.
export const nativeData: FabMenuItemProps = { 'children': 'Document', 'data-action': 'document' };
// @ts-expect-error Selected settings are not part of FabMenuItem's action-only API.
export const selected: FabMenuItemProps = { children: 'Document', selected: true };
// @ts-expect-error Parent close behavior remains the existing action contract.
export const closeOnClick: FabMenuItemProps = { children: 'Document', closeOnClick: false };
// @ts-expect-error Tooltip anatomy does not exist in this menu action.
export const unsupportedTooltip: FabMenuItemSlots = { tooltip: 'span' };
// @ts-expect-error Supporting-text anatomy is not exposed by this action-only contract.
export const unsupportedSupportingText: FabMenuItemSlotProps = { supportingText: { title: 'Unavailable' } };
// @ts-expect-error Slot content remains component-owned.
export const slotChildren: FabMenuItemSlotProps = { label: { children: 'Replace label' } };
// @ts-expect-error Raw HTML cannot replace owned action contents.
export const slotHtml: FabMenuItemSlotProps = { content: { dangerouslySetInnerHTML: { __html: 'Replace' } } };

export const classKey: FabMenuItemClassKey = 'content';
export const tokenKey: FabMenuItemTokenKey = 'disabledContainerColor';
export const rootClass: 'md3e-FabMenuItem-root' = fabMenuItemClasses.root;
export const minHeightToken: '--md-comp-fab-menu-item-min-height' = fabMenuItemTokens.minHeight;
export const customized = (
  <FabMenuItem
    slotProps={{
      root: {
        className: 'document-action',
        style: {
          [fabMenuItemTokens.minHeight]: '72px',
          [fabMenuItemTokens.containerColor]: 'papayawhip',
          [fabMenuItemTokens.disabledContainerColor]: 'silver',
          [fabMenuItemTokens.labelFontSize]: '1.125rem',
        },
      },
      content: { style: { [fabMenuItemTokens.paddingInline]: '28px', [fabMenuItemTokens.contentGap]: '12px' } },
    }}
  >
    Document
  </FabMenuItem>
);
// @ts-expect-error Class maps are literal and readonly.
fabMenuItemClasses.root = 'other-root';
// @ts-expect-error Token maps are literal and readonly.
fabMenuItemTokens.minHeight = '--other-height';
// @ts-expect-error Browser focus remains CSS-owned.
export const focused: FabMenuItemClassKey = 'focused';
// @ts-expect-error Width/opacity choreography belongs to FabMenu, not an item design control.
export const privateChoreography: FabMenuItemTokenKey = 'staggerDelay';
