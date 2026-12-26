import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BottomSheet,
  Calendar,
  SideSheet,
  NavigationDrawer,
  NavigationItem,
  Dialog,
  DialogTitle,
  DialogContent,
  Collapsible,
  Menu,
  MenuItem,
  Slider,
  TextField,
  Checkbox,
  Button,
  ThemeProvider,
} from '@flaut-travel/react-md3e';

const { scenario, keepMounted } = Reflect.get(window, 'options') as { scenario: string; keepMounted: boolean };
const trigger = (
  <button type="button" id="trigger">
    Open
  </button>
);
const icon = (
  <svg width="20" height="20" viewBox="0 0 20 20">
    <path d="M1 10h18M10 1v18" stroke="currentColor" />
  </svg>
);

function Example() {
  const [open, setOpen] = useState(false);
  const items = (count: number, render: (index: number) => React.ReactNode) =>
    Array.from({ length: count }, (_, i) => render(i));

  switch (scenario) {
    case 'calendar':
      return <Calendar defaultValue="2026-11-18" locale="en-US" />;
    case 'drawer':
      return (
        <NavigationDrawer trigger={trigger} header="Filters" slotProps={{ root: { 'aria-label': 'Filters' } }}>
          {items(16, (i) => (
            <NavigationItem key={i} icon={icon} value={String(i)}>
              Filter {i}
            </NavigationItem>
          ))}
        </NavigationDrawer>
      );
    case 'side':
      return (
        <SideSheet trigger={trigger} header="Filters" slotProps={{ paper: { 'aria-label': 'Filters' } }}>
          Filters
        </SideSheet>
      );
    case 'menu':
      return (
        <Menu trigger={trigger}>
          {items(50, (i) => (
            <MenuItem key={i} leading={icon}>
              Item {i}
            </MenuItem>
          ))}
        </Menu>
      );
    case 'dialog':
      return (
        <>
          <button type="button" id="trigger" onClick={() => setOpen(true)}>
            Open
          </button>
          <Dialog open={open} onClose={() => setOpen(false)}>
            <DialogTitle>Filters</DialogTitle>
            <DialogContent>Details</DialogContent>
          </Dialog>
        </>
      );
    case 'collapse':
      return (
        <Collapsible trigger={trigger}>
          {items(20, (i) => (
            <div key={i}>Option {i}</div>
          ))}
        </Collapsible>
      );
    case 'slider':
      return <Slider label="Volume" defaultValue={40} valueLabelDisplay="auto" />;
    default:
      return (
        <BottomSheet trigger={trigger} keepMounted={keepMounted} slotProps={{ paper: { 'aria-label': 'Filters' } }}>
          {scenario === 'text' && 'Filter flights'}
          {scenario === 'form' && (
            <form>
              <Menu trigger={<button type="button">Options</button>}>
                <MenuItem>Direct</MenuItem>
              </Menu>
              {items(30, (i) => (
                <div key={i}>
                  <TextField label={`City ${i}`} />
                  <label>
                    <Checkbox />
                    Nearby {i}
                  </label>
                </div>
              ))}
            </form>
          )}
          {scenario === 'list' &&
            items(150, (i) => (
              <div key={i}>
                <Button startIcon={icon}>Flight {i}</Button>
              </div>
            ))}
        </BottomSheet>
      );
  }
}

createRoot(document.querySelector('main')!).render(
  <ThemeProvider>
    <Example />
  </ThemeProvider>,
);
