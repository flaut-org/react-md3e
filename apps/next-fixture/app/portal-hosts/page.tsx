'use client';

import { useCallback, useRef, useState } from 'react';
import {
  Autocomplete,
  BottomSheet,
  DatePicker,
  DateRangePicker,
  Dialog,
  DialogTitle,
  FabMenu,
  FabMenuItem,
  Menu,
  MenuItem,
  MenuSubmenu,
  NavigationDrawer,
  NavigationItem,
  Popover,
  Search,
  SideSheet,
  Snackbar,
  ThemeProvider,
} from '@flaut-travel/react-md3e';

export default function PortalHosts() {
  const target = useRef<HTMLDivElement>(null);
  const container = useCallback(() => target.current, []);
  const [host, setHost] = useState<'dark' | 'light' | 'none'>('none');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [initial, setInitial] = useState(false);

  return (
    <ThemeProvider colorScheme="light">
      <main>
        <h1>Portal hosts</h1>
        <div className="fixture-row">
          <button type="button" onClick={() => setHost('dark')}>
            Mount dark host
          </button>
          <button type="button" onClick={() => setHost('light')}>
            Switch to light host
          </button>
          <button
            type="button"
            onClick={() => {
              setInitial(true);
              setHost('dark');
            }}
          >
            Mount open menu
          </button>
        </div>
        <div className="fixture-row">
          <Menu container={container} trigger={<button type="button">Commands</button>}>
            <MenuItem>Save</MenuItem>
          </Menu>
          <Menu trigger={<button type="button">Parent</button>}>
            <MenuSubmenu label="More" container={container}>
              <MenuItem>Export</MenuItem>
            </MenuSubmenu>
          </Menu>
          <FabMenu label="Create" icon="+" menuProps={{ container, keepMounted: false }}>
            <FabMenuItem icon="A">Article</FabMenuItem>
            <FabMenuItem icon="B">Book</FabMenuItem>
          </FabMenu>
          <button type="button" onClick={() => setDialogOpen(true)}>
            Dialog
          </button>
          <Dialog container={container} open={dialogOpen} onClose={() => setDialogOpen(false)}>
            <DialogTitle>Confirmation</DialogTitle>
            <button type="button" onClick={() => setDialogOpen(false)}>
              Cancel
            </button>
          </Dialog>
          <BottomSheet
            container={container}
            trigger={<button type="button">Bottom sheet</button>}
            slotProps={{ paper: { 'aria-label': 'Bottom' } }}
          >
            Bottom
          </BottomSheet>
          <SideSheet
            container={container}
            open={sideOpen}
            onOpenChange={setSideOpen}
            trigger={<button type="button">Side sheet</button>}
            slotProps={{ paper: { 'aria-label': 'Side' } }}
          >
            Side
          </SideSheet>
          <NavigationDrawer
            container={container}
            trigger={<button type="button">Drawer</button>}
            slotProps={{ root: { 'aria-label': 'Destinations' } }}
          >
            <NavigationItem value="inbox" icon="A">
              Inbox
            </NavigationItem>
          </NavigationDrawer>
          <Popover
            trigger={<button type="button">Popover</button>}
            container={container}
            slotProps={{ paper: { 'aria-label': 'Details' } }}
          >
            <button type="button">Details</button>
          </Popover>
          <Search label="Search" container={container}>
            <button type="button">Result</button>
          </Search>
          <Autocomplete label="Destination" options={['London', 'Rome']} container={container} />
          <button type="button" onClick={() => setNoticeOpen(true)}>
            Notify
          </button>
          <Snackbar
            open={noticeOpen}
            onOpenChange={setNoticeOpen}
            container={container}
            message="Saved"
            showCloseButton
          />
          <DatePicker
            variant="modal"
            label="Departure"
            container={container}
            slotProps={{ openPickerButton: { 'aria-label': 'Choose departure' } }}
          />
          <DateRangePicker
            variant="modal"
            label="Trip"
            container={container}
            slotProps={{ openPickerButton: { 'aria-label': 'Choose trip' } }}
          />
          {initial && (
            <Menu defaultOpen container={container} trigger={<button type="button">Initial menu</button>}>
              <MenuItem>Initially open</MenuItem>
            </Menu>
          )}
        </div>
      </main>
      {host !== 'none' && (
        <ThemeProvider colorScheme={host} key={host}>
          <div id={`${host}-host`} ref={target} />
        </ThemeProvider>
      )}
    </ThemeProvider>
  );
}
