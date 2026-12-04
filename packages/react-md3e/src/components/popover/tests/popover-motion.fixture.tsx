import { createRoot } from 'react-dom/client';
import { Button, Popover, PopoverClose, TextField, ThemeProvider } from '@flaut-travel/react-md3e';
import type { Theme } from '@flaut-travel/react-md3e';

declare global {
  interface Window {
    popoverMotionTheme: Theme;
  }
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Popover motion fixture requires a root element.');
}

createRoot(host).render(
  <ThemeProvider
    theme={window.popoverMotionTheme}
    colorScheme={host.dataset.scheme === 'dark' ? 'dark' : 'light'}
    slotProps={{
      root: {
        dir: host.dataset.direction === 'rtl' ? 'rtl' : 'ltr',
        style: { minHeight: '100vh', padding: 24, boxSizing: 'border-box' },
      },
    }}
  >
    <h1 id="motion-heading">Popover preferences</h1>
    <Popover
      keepMounted={host.dataset.retained === 'true'}
      trigger={<Button>Motion popover</Button>}
      slotProps={{
        trigger: { id: 'motion-trigger' },
        positioner: { id: 'motion-positioner' },
        paper: { 'id': 'motion-paper', 'aria-label': 'Motion options' },
      }}
    >
      <TextField label="Travel note" fullWidth />
      <PopoverClose variant="text">Done</PopoverClose>
    </Popover>
    <button type="button" id="motion-outside">
      Outside action
    </button>
  </ThemeProvider>,
);
