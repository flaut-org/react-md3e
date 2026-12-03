import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ChipSet } from '../chip-set.component';
import type {
  ChipSetOwnerState,
  ChipSetProps,
  ChipSetRootSlotProps,
  ChipSetSlotProps,
  ChipSetSlots,
} from '../../chip.types';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

const slots = { root: ForwardingRoot } satisfies ChipSetSlots;
const root = {
  'aria-label': 'Flight filters',
  'id': 'flight-filters',
  'dir': 'rtl',
  'className': 'filters',
  'style': { maxWidth: 320 },
  'ref': createRef<HTMLDivElement>(),
  'data-kind': 'flight',
  'onKeyDown': (event) => event.preventDefault(),
} satisfies ChipSetRootSlotProps;
const slotProps = {
  root: (state: ChipSetOwnerState) => ({ ...root, 'data-orientation-copy': state.orientation }),
} satisfies ChipSetSlotProps;

export const named = <ChipSet slots={slots} slotProps={slotProps} orientation="vertical" disabled loopFocus={false} />;
export const labelled: ChipSetProps = {
  slotProps: { root: { 'aria-labelledby': 'filters-title' } },
  children: 'Filters',
};
export const nativeReplacement = <ChipSet slots={{ root: 'section' }} slotProps={{ root }} />;
// @ts-expect-error The toolbar must be named through its native root slot.
export const unnamed = <ChipSet />;
// @ts-expect-error Native root props must preserve a label or labelledby.
export const unnamedRoot = <ChipSet slotProps={{ root: { id: 'filters' } }} />;
// @ts-expect-error Callback results must preserve the accessible-name contract.
export const unnamedCallback = <ChipSet slotProps={{ root: () => ({ className: 'filters' }) }} />;
// @ts-expect-error Native labels belong in slotProps.root.
export const topNativeName: ChipSetProps = { 'aria-label': 'Filters', 'slotProps': { root } };
// @ts-expect-error Native ids belong in slotProps.root.
export const topNativeId = <ChipSet id="filters" slotProps={{ root }} />;
// @ts-expect-error Native direction belongs in slotProps.root.
export const topNativeDirection = <ChipSet dir="rtl" slotProps={{ root }} />;
// @ts-expect-error Native refs belong in slotProps.root.
export const topNativeRef = <ChipSet ref={createRef<HTMLDivElement>()} slotProps={{ root }} />;
// @ts-expect-error Native handlers belong in slotProps.root.
export const topNativeEvent = <ChipSet onKeyDown={() => undefined} slotProps={{ root }} />;
// @ts-expect-error Native style belongs in slotProps.root.
export const topNativeStyle = <ChipSet style={{ opacity: 0.8 }} slotProps={{ root }} />;
// @ts-expect-error Native className belongs in slotProps.root.
export const topNativeClass = <ChipSet className="filters" slotProps={{ root }} />;
// @ts-expect-error The ChipSet parent has no child label node slot.
export const fakeLabel = <ChipSet slots={{ label: 'strong' }} slotProps={{ root }} />;
// @ts-expect-error Native children remain owned by the parent component.
export const injectedChildren: ChipSetRootSlotProps = { ...root, children: 'Other children' };
export const injectedHtml: ChipSetRootSlotProps = {
  ...root,
  // @ts-expect-error Raw HTML cannot replace the authored Chip children.
  dangerouslySetInnerHTML: { __html: '<button>Other</button>' },
};
// @ts-expect-error A group does not own chip selection.
export const selectedGroup: ChipSetProps = { value: ['nonstop'], slotProps: { root } };
