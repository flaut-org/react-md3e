import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Toolbar } from '../toolbar.component';
import { toolbarClasses, toolbarTokens } from '..';
import type { ToolbarClassKey, ToolbarTokenKey } from '..';
import type {
  ToolbarOwnerState,
  ToolbarProps,
  ToolbarRootSlotProps,
  ToolbarSlotProps,
  ToolbarSlots,
} from '../toolbar.types';

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

const root = { 'aria-label': 'Document commands', 'ref': createRef<HTMLDivElement>() } satisfies ToolbarRootSlotProps;
const slots = {
  root: ForwardingPart,
  controls: 'section',
  surface: ForwardingPart,
  leading: 'div',
  middle: 'div',
  primaryAction: 'div',
  trailing: 'div',
  fab: 'div',
} satisfies ToolbarSlots;
const slotProps = {
  root: (state: ToolbarOwnerState) => ({ ...root, 'data-kind': state.variant }),
  controls: { ref: createRef<HTMLDivElement>(), onKeyDown: (event) => event.preventDefault() },
  surface: ({ expanded }) => ({ 'data-configured-expansion': expanded }),
  leading: { title: 'Leading commands' },
  middle: { title: 'Commands' },
  primaryAction: { title: 'Primary command' },
  trailing: { title: 'Trailing commands' },
  fab: { title: 'Create command' },
} satisfies ToolbarSlotProps;

export const dockedSlots = (
  <Toolbar dense shape="rounded" slots={slots} slotProps={slotProps}>
    Commands
  </Toolbar>
);
export const floatingSlots = (
  <Toolbar
    variant="floating"
    orientation="vertical"
    primaryAction={<button type="button">Publish</button>}
    defaultExpanded={false}
    slots={slots}
    slotProps={{ root: ({ expanded }) => ({ 'aria-label': expanded ? 'All tools' : 'Primary tool' }) }}
  />
);
export const labelledBy = (
  <Toolbar keyboardNavigation={false} slotProps={{ root: { 'aria-labelledby': 'commands' } }} />
);

export const parts: ToolbarClassKey[] = ['root', 'controls', 'primaryAction', 'fab', 'withPrimary', 'dense'];
export const controls: ToolbarTokenKey[] = [
  'containerColor',
  'containerSize',
  'containerShadow',
  'verticalExternalMargin',
];
export const customized = (
  <Toolbar
    dense
    shape="rounded"
    slotProps={{
      root: {
        'aria-label': 'Customized tools',
        'className': toolbarClasses.root,
        'style': { [toolbarTokens.containerSize]: '72px', [toolbarTokens.dockedContainerShape]: '19px' },
      },
      controls: { className: toolbarClasses.controls },
      surface: { className: toolbarClasses.surface },
    }}
  />
);

// @ts-expect-error Toolbar owns no native ripple slot.
export const invalidPart: ToolbarClassKey = 'ripple';
// @ts-expect-error Unknown design-control keys are rejected.
export const invalidToken: ToolbarTokenKey = 'arbitraryCss';
// @ts-expect-error Semantic class identifiers are readonly.
toolbarClasses.root = 'other';
// @ts-expect-error Component token identifiers are readonly.
toolbarTokens.containerSize = '--other';

// @ts-expect-error A toolbar requires a named root slot.
export const unnamed = <Toolbar />;
// @ts-expect-error Native-only objects cannot replace the named root contract.
export const unnamedRoot = <Toolbar slotProps={{ root: { id: 'toolbar' } }} />;
// @ts-expect-error Callbacks must return an accessible name.
export const unnamedRootCallback = <Toolbar slotProps={{ root: () => ({ id: 'toolbar' }) }} />;
// @ts-expect-error Native attributes belong in a slot.
export const topId = <Toolbar id="toolbar" slotProps={{ root }} />;
// @ts-expect-error Native styles belong in a slot.
export const topStyle = <Toolbar style={{ padding: 8 }} slotProps={{ root }} />;
// @ts-expect-error Native classes belong in a slot.
export const topClass = <Toolbar className="toolbar" slotProps={{ root }} />;
// @ts-expect-error Native refs belong in a slot.
export const topRef = <Toolbar ref={createRef<HTMLDivElement>()} slotProps={{ root }} />;
// @ts-expect-error Generic native events belong in a slot.
export const topEvent = <Toolbar onKeyDown={() => undefined} slotProps={{ root }} />;
// @ts-expect-error Native accessible names are not own component props.
export const topAria: ToolbarProps = { 'aria-label': 'Commands', 'slotProps': { root } };
// @ts-expect-error There is no absent transition host.
export const invalidSlot = <Toolbar slots={{ transition: 'div' }} slotProps={{ root }} />;
// @ts-expect-error The real controls role/orientation/name belongs to Toolbar.
export const invalidControls = <Toolbar slotProps={{ root, controls: { role: 'button' } }} />;
// @ts-expect-error Slot content belongs to the component.
export const invalidContent = <Toolbar slotProps={{ root, surface: { children: 'Overwritten' } }} />;
// @ts-expect-error Docked toolbars are horizontal.
export const verticalDocked = <Toolbar orientation="vertical" slotProps={{ root }} />;
// @ts-expect-error A floating toolbar sizes to its content.
export const fullFloating = <Toolbar variant="floating" fullWidth slotProps={{ root }} />;
