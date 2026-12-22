'use client';

import { useState } from 'react';
import {
  Button,
  ButtonGroup,
  ButtonGroupButton,
  MenuItem,
  Popover,
  PopoverClose,
  SplitButton,
  ThemeProvider,
  Toolbar,
} from '@flaut-travel/react-md3e';

const icon = (
  <svg viewBox="0 0 24 24">
    <path d="M0 0L24 12L0 24Z" />
  </svg>
);
const actions = ['Undo changes', 'Redo changes', 'Share document'].map((action) => (
  <Button key={action}>{action}</Button>
));

export default function ButtonReflowPage() {
  const [calls, setCalls] = useState(0);

  return (
    <ThemeProvider>
      <main style={{ padding: 16, display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <div style={{ width: 280, display: 'grid', gap: 16 }}>
          <Button fullWidth>Nach verfügbaren Flügen suchen</Button>
          <Button variant="tonal" fullWidth>
            Verfügbare Flüge suchen
          </Button>
          <Button fullWidth loading>
            Nach verfügbaren Flügen suchen
          </Button>
        </div>
        <div style={{ width: 240 }}>
          <SplitButton
            startIcon={icon}
            fullWidth
            menuButtonLabel="Delivery options"
            menu={<MenuItem>Tomorrow</MenuItem>}
            onClick={() => setCalls((count) => count + 1)}
          >
            Schedule delivery
          </SplitButton>
        </div>
        <div style={{ width: 190 }}>
          <Button fullWidth variant="outlined" startIcon={icon}>
            Schedule delivery
          </Button>
        </div>
        <output>{calls}</output>
        <div style={{ width: 172, display: 'flex', gap: 4 }}>{actions}</div>
        <div style={{ width: 220 }}>
          <Toolbar variant="floating" slotProps={{ root: { 'aria-label': 'Edit' } }}>
            {actions}
          </Toolbar>
        </div>
        <div style={{ maxWidth: 640 }}>
          <ButtonGroup fullWidth defaultValue="first" slotProps={{ root: { 'aria-label': 'Destinations' } }}>
            <ButtonGroupButton value="first">First destination with extra information</ButtonGroupButton>
            <ButtonGroupButton value="second">Київ – 東京</ButtonGroupButton>
            <ButtonGroupButton value="third">Return flight</ButtonGroupButton>
          </ButtonGroup>
        </div>
        <Popover trigger={<button type="button">Settings</button>} slotProps={{ paper: { 'aria-label': 'Settings' } }}>
          <PopoverClose fullWidth>Зберегти зміни й закрити налаштування</PopoverClose>
        </Popover>
      </main>
    </ThemeProvider>
  );
}
