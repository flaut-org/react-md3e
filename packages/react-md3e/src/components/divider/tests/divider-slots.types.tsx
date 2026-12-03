import type { ComponentPropsWithRef } from 'react';
import { Divider } from '../divider.component';
import type { DividerOwnerState, DividerProps, DividerSlotProps, DividerSlots } from '../divider.types';

function Root(props: ComponentPropsWithRef<'hr'>) {
  return <hr {...props} />;
}

export const slots: DividerSlots = { root: Root };
export const slotProps: DividerSlotProps = {
  root: ({ orientation, variant, flexItem, decorative }: DividerOwnerState) => ({
    'id': 'separator',
    'dir': 'rtl',
    'className': 'custom-divider',
    'style': { maxInlineSize: 320 },
    'aria-label': 'Flight sections',
    'data-current-state': `${orientation}:${variant}:${flexItem}:${decorative}`,
    'onClick': (event) => event.currentTarget.focus(),
    'ref': (node) => {
      node?.focus();
    },
  }),
};
export const custom = <Divider orientation="vertical" variant="middle" flexItem slots={slots} slotProps={slotProps} />;

// @ts-expect-error Divider has no text-wrapper anatomy.
export const unknownSlot = <Divider slots={{ wrapper: 'span' }} />;
// @ts-expect-error Divider owns its content and has no children API.
export const children = <Divider>Trip sections</Divider>;
// @ts-expect-error Slot children are component-owned.
export const slotChildren = <Divider slotProps={{ root: { children: 'Trip sections' } }} />;
// @ts-expect-error Slot HTML content is component-owned.
export const slotHtml = <Divider slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'Trip sections' } } }} />;
// @ts-expect-error Native classes belong to slotProps.root.
export const nativeClass = <Divider className="divider" />;
// @ts-expect-error Native styles belong to slotProps.root.
export const nativeStyle = <Divider style={{ inlineSize: 200 }} />;
// @ts-expect-error Native identity belongs to slotProps.root.
export const nativeId = <Divider id="separator" />;
// @ts-expect-error Native direction belongs to slotProps.root.
export const nativeDir = <Divider dir="rtl" />;
// @ts-expect-error Generic DOM events belong to slotProps.root.
export const nativeEvent = <Divider onClick={() => undefined} />;
// @ts-expect-error Native refs belong to slotProps.root.
export const nativeRef = <Divider ref={() => undefined} />;
// @ts-expect-error ARIA props belong to slotProps.root; object types also reject hyphenated attributes.
export const nativeAria = { 'aria-label': 'Sections' } satisfies DividerProps;
