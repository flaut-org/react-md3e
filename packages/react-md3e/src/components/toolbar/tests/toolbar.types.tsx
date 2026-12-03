import { Toolbar, ToolbarOverflow, Button, Fab, MenuItem } from '@flaut-travel/react-md3e';
import { Toolbar as SubpathToolbar } from '@flaut-travel/react-md3e/toolbar';
import type { ToolbarOverflowAction } from '@flaut-travel/react-md3e/toolbar';

const actions: readonly ToolbarOverflowAction[] = [
  { id: 'save', control: <Button>Save</Button>, menuItem: <MenuItem>Save</MenuItem>, overflow: 'never', priority: 2 },
];

export const docked = (
  <Toolbar
    dense
    shape="rounded"
    fullWidth
    slotProps={{ root: { 'aria-label': 'Commands', 'ref': (node) => node?.focus() } }}
  >
    <Button>Save</Button>
  </Toolbar>
);
export const floating = (
  <SubpathToolbar
    variant="floating"
    slotProps={{ root: { 'aria-label': 'Tools' } }}
    color="vibrant"
    orientation="vertical"
    fab={<Fab slotProps={{ root: { 'aria-label': 'Create' } }}>+</Fab>}
    defaultExpanded={false}
    onExpandedChange={(next, event) => {
      if (next) {
        event.preventDefault();
      }
    }}
  >
    <ToolbarOverflow label="More tools" actions={actions} />
  </SubpathToolbar>
);
export const server = (
  <Toolbar slotProps={{ root: { 'aria-label': 'Status' } }} keyboardNavigation={false}>
    <span>Saved</span>
  </Toolbar>
);
export const verticalDocked = (
  // @ts-expect-error Docked toolbars are horizontal.
  <Toolbar slotProps={{ root: { 'aria-label': 'Commands' } }} variant="docked" orientation="vertical" />
);
export const dockedFab = (
  // @ts-expect-error A docked toolbar uses an embedded primary action.
  <Toolbar
    slotProps={{ root: { 'aria-label': 'Commands' } }}
    fab={<Fab slotProps={{ root: { 'aria-label': 'Create' } }}>+</Fab>}
  />
);
// @ts-expect-error Collapse is a floating-only scroll behavior.
export const dockedCollapse = <Toolbar slotProps={{ root: { 'aria-label': 'Commands' } }} scrollBehavior="collapse" />;
// @ts-expect-error Floating toolbars size to their content.
export const fullFloating = <Toolbar slotProps={{ root: { 'aria-label': 'Commands' } }} variant="floating" fullWidth />;
// @ts-expect-error Toolbar colors use MD3 configurations.
export const palette = <Toolbar slotProps={{ root: { 'aria-label': 'Commands' } }} color="primary" />;

// @ts-expect-error Overflow menu representation is explicit.
const implicitAction: ToolbarOverflowAction = { id: 'save', control: <Button>Save</Button> };

export const implicitMenu = <ToolbarOverflow label="More tools" actions={[implicitAction]} />;
