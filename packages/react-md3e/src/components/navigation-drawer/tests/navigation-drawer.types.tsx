import { createRef } from 'react';
import { NavigationDrawer } from '../navigation-drawer.component';
import { NavigationItem } from '../../navigation-item/navigation-item.component';

export const drawerType = (
  <NavigationDrawer
    variant="standard"
    slotProps={{ root: { 'aria-labelledby': 'navigation-title', 'ref': createRef<HTMLElement>() } }}
    header={<h2 id="navigation-title">Mail</h2>}
    defaultValue="inbox"
  >
    <NavigationItem value="inbox" badge="24">
      Inbox
    </NavigationItem>
  </NavigationDrawer>
);
export const modalDrawerType = (
  <NavigationDrawer
    slotProps={{ root: { 'aria-label': 'Mail' } }}
    defaultOpen
    initialFocus={createRef<HTMLButtonElement>()}
    onOpenChange={(_open, event) => !event.defaultPrevented}
  />
);
// @ts-expect-error Anchors are logical start-edge navigation, not supplementary side sheets.
export const wrongDrawerAnchor = <NavigationDrawer slotProps={{ root: { 'aria-label': 'Mail' } }} anchor="end" />;
