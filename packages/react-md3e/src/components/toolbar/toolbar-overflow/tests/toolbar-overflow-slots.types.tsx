import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ToolbarOverflow } from '../toolbar-overflow.component';
import { toolbarOverflowClasses, toolbarOverflowTokens } from '../..';
import type { ToolbarOverflowClassKey, ToolbarOverflowTokenKey } from '../..';
import type {
  ToolbarOverflowProps,
  ToolbarOverflowSlotProps,
  ToolbarOverflowSlots,
  ToolbarOverflowOwnerState,
  ToolbarOverflowActionOwnerState,
} from '../../toolbar.types';

function NativeRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

const actions = [{ id: 'save', control: <button type="button">Save</button>, menuItem: <span>Save</span> }];
const slots = {
  root: NativeRoot,
  action: 'section',
  trigger: 'button',
  icon: 'svg',
  paper: NativeRoot,
} satisfies ToolbarOverflowSlots;
const slotProps = {
  root: (state: ToolbarOverflowOwnerState) => ({
    'id': 'commands',
    'data-overflow-count': state.overflowCount,
    'ref': createRef<HTMLDivElement>(),
  }),
  action: (state: ToolbarOverflowActionOwnerState) => ({
    'data-action-id': state.action.id,
    'data-index': state.actionIndex,
  }),
  trigger: { ref: createRef<HTMLButtonElement>(), onClick: (event) => event.preventDefault() },
  icon: { viewBox: '0 0 24 24' },
  menuItemContainer: ({ overflowed }) => ({ 'data-moved': overflowed }),
  portal: { dir: 'rtl' },
  list: ({ expanded }) => ({ 'data-expanded': expanded }),
} satisfies ToolbarOverflowSlotProps;

export const decorated = (
  <ToolbarOverflow actions={actions} label="More commands" slots={slots} slotProps={slotProps} />
);
export const minimal: ToolbarOverflowProps = { actions, label: 'More' };
export const classKeys: ToolbarOverflowClassKey[] = ['root', 'paper', 'list', 'vertical', 'overflowed', 'empty'];
export const tokenKeys: ToolbarOverflowTokenKey[] = ['itemSpacing', 'verticalActionMinBlockSize'];
export const customized = (
  <ToolbarOverflow
    actions={actions}
    label="More commands"
    slotProps={{
      root: {
        className: toolbarOverflowClasses.root,
        style: {
          [toolbarOverflowTokens.itemSpacing]: '9px',
          [toolbarOverflowTokens.verticalActionMinBlockSize]: '58px',
        },
      },
      trigger: { className: toolbarOverflowClasses.trigger },
      paper: { className: toolbarOverflowClasses.paper },
      list: { className: toolbarOverflowClasses.list },
    }}
  />
);
// @ts-expect-error Class keys do not describe phantom wrappers.
export const invalidClass: ToolbarOverflowClassKey = 'menuWrapper';
// @ts-expect-error Visual skin remains owned by Menu and IconButton.
export const invalidToken: ToolbarOverflowTokenKey = 'containerColor';
// @ts-expect-error Public semantic identifiers are readonly.
toolbarOverflowClasses.root = 'other';
// @ts-expect-error Public design-control identifiers are readonly.
toolbarOverflowTokens.itemSpacing = '--other';
// @ts-expect-error Native root id belongs in slotProps.root.
export const nativeId = <ToolbarOverflow actions={actions} label="More" id="commands" />;
// @ts-expect-error Native ref belongs in slotProps.root.
export const nativeRef = <ToolbarOverflow actions={actions} label="More" ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Native events belong in slotProps.root.
export const nativeEvent = <ToolbarOverflow actions={actions} label="More" onClick={() => undefined} />;
export const invalidChildren = (
  // @ts-expect-error This component owns its authored action representations.
  <ToolbarOverflow actions={actions} label="More">
    Other
  </ToolbarOverflow>
);
// @ts-expect-error Native attributes are not top-level own props.
export const nativeAria: ToolbarOverflowProps = { actions, 'label': 'More', 'aria-label': 'Commands' };
// @ts-expect-error No unrelated or inert transition slot exists.
export const invalidSlot = <ToolbarOverflow actions={actions} label="More" slots={{ transition: 'div' }} />;
export const slotChildren = (
  // @ts-expect-error Child content belongs to the action model.
  <ToolbarOverflow actions={actions} label="More" slotProps={{ action: { children: 'Other' } }} />
);
