import { createRef } from 'react';
import type { ComponentPropsWithRef, MouseEvent } from 'react';
import { ListItem } from '../list-item.component';
import type { ListItemProps } from '../list-item.types';
import { listItemClasses, listItemTokens } from '../..';
import type { ListItemClassKey, ListItemTokenKey } from '../..';

export const rootClassKey: ListItemClassKey = 'root';
export const gapTokenKey: ListItemTokenKey = 'gap';
export const customDesign = (
  <ListItem
    primary="Custom design"
    slotProps={{
      root: { className: listItemClasses.root, style: { [listItemTokens.gap]: '20px' } },
      primary: { className: listItemClasses.primary },
    }}
  />
);

// @ts-expect-error Class maps are readonly public literals.
listItemClasses.root = 'consumer';
// @ts-expect-error Token maps are readonly public literals.
listItemTokens.gap = '--consumer-gap';
// @ts-expect-error Only declared semantic slots and states are class keys.
export const invalidClassKey: ListItemClassKey = 'focused';
// @ts-expect-error Shared typography is not a ListItem-owned token.
export const invalidTokenKey: ListItemTokenKey = 'primaryFontSize';

export const nativeParts = (
  <ListItem
    primary="Trip"
    secondary="Lisbon"
    overline="Saved"
    leading="L"
    trailing="Soon"
    slotProps={{
      root: { id: 'trip', dir: 'rtl', ref: createRef<HTMLLIElement>(), onClick: (event) => event.currentTarget.value },
      primary: (state) => ({ 'data-lines': state.lines, 'className': state.selected ? 'selected' : 'idle' }),
      secondary: { title: 'Supporting text' },
      overline: { style: { fontWeight: 700 } },
      leading: { ref: createRef<HTMLSpanElement>() },
      trailing: { 'data-trailing': '' },
    }}
  />
);
export const customAction = (
  <ListItem
    value="trip"
    slots={{ action: (props: ComponentPropsWithRef<'button'>) => <button type="button" {...props} /> }}
    slotProps={{
      action: {
        ref: createRef<HTMLButtonElement>(),
        onClick: (event: MouseEvent<HTMLButtonElement>) => event.currentTarget.focus(),
      },
      selectionIndicator: (state) => ({ 'data-selected-value': state.selected }),
      ripple: { ref: createRef<HTMLSpanElement>() },
    }}
  >
    Trip
  </ListItem>
);
export const anchorDecorations: ListItemProps = {
  action: { href: '/trip' },
  slotProps: { action: { ref: createRef<HTMLAnchorElement>(), target: '_blank', rel: 'noopener' } },
};
export const disclosure: ListItemProps = {
  expansion: { content: 'Nested content', panelProps: { ref: createRef<HTMLDivElement>() } },
  slotProps: {
    root: (state) => ({ 'data-expanded': state.expanded }),
    expansionPanel: { id: 'trip-panel', ref: createRef<HTMLDivElement>() },
    expansionContent: { title: 'Trip content' },
    expansionIndicator: { 'data-chevron': '' },
    secondaryAction: { 'data-supplementary': '' },
  },
};

// @ts-expect-error Native surface props belong to slotProps.root.
export const invalidRootId: ListItemProps = { id: 'trip' };
// @ts-expect-error Generic DOM handlers belong to slotProps.root or slotProps.action.
export const invalidClick: ListItemProps = { onClick: () => {} };
// @ts-expect-error Native refs belong to slotProps.root.
export const invalidRef: ListItemProps = { ref: createRef<HTMLLIElement>() };
// @ts-expect-error Native styles belong to slotProps.root.
export const invalidStyle: ListItemProps = { style: { color: 'red' } };
// @ts-expect-error Selection state comes from List.
export const invalidSelected: ListItemProps = { value: 'trip', selected: true };
// @ts-expect-error Slot children remain component-owned.
export const invalidSlotChildren: ListItemProps = { slotProps: { primary: { children: 'Wrong' } } };
// @ts-expect-error Public parts do not expose arbitrary slot names.
export const invalidSlot: ListItemProps = { slots: { madeUp: 'span' } };

export const actionInference: ListItemProps = {
  action: {},
  slotProps: { action: { onClick: (event) => event.currentTarget.focus() } },
};
