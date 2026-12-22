'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import {
  BottomSheet,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  ThemeProvider,
} from '@flaut-travel/react-md3e';

const enlarged = {
  '--md-sys-typescale-headline-small-size': '48px',
  '--md-sys-typescale-headline-small-line-height': '64px',
  '--md-sys-typescale-body-medium-size': '28px',
  '--md-sys-typescale-body-medium-line-height': '40px',
  '--md-sys-typescale-label-large-size': '28px',
  '--md-sys-typescale-label-large-line-height': '40px',
} as CSSProperties;

export default function OverlayReflow() {
  const [confirmed, setConfirmed] = useState(false);
  const [prompt, setPrompt] = useState<'enlarged' | 'translated'>();
  const translated = prompt === 'translated';
  const close = () => setPrompt(undefined);

  return (
    <ThemeProvider slotProps={{ root: { style: prompt === 'enlarged' ? enlarged : undefined } }}>
      <button type="button" onClick={() => setPrompt('enlarged')}>
        Save
      </button>
      <button type="button" onClick={() => setPrompt('translated')}>
        Travel
      </button>
      <Dialog open={prompt !== undefined} onClose={close}>
        <DialogTitle>
          {translated
            ? 'Reiseplanung für internationale Familien und barrierefreie Verbindungen gemeinsam bestätigen'
            : 'Save this travel collection?'}
        </DialogTitle>
        <DialogContent dividers={!translated}>
          <DialogContentText>Review the journey details before saving.</DialogContentText>
          <input aria-label="Journey" style={{ boxSizing: 'border-box', width: '100%' }} />
        </DialogContent>
        <DialogActions>
          <Button variant="text" slotProps={{ root: { onClick: close } }}>
            Cancel
          </Button>
          <Button variant="text">Save collection</Button>
        </DialogActions>
      </Dialog>
      <BottomSheet
        trigger={<button type="button">Passengers</button>}
        slotProps={{ paper: { 'aria-label': 'Preferences', 'style': { fontSize: 32, lineHeight: 1.5 } } }}
        header={<h2 style={{ margin: 0, fontSize: 44 }}>Passenger preferences</h2>}
        actions={<Button slotProps={{ root: { onClick: () => setConfirmed(true) } }}>Confirm</Button>}
      >
        Choose a seat for each passenger.
        {confirmed && <output>Confirmed</output>}
      </BottomSheet>
    </ThemeProvider>
  );
}
