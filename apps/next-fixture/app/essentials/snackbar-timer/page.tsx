'use client';

import { useState } from 'react';
import { Snackbar, ThemeProvider } from '@flaut-travel/react-md3e';

export default function SnackbarTimerPage() {
  const [open, setOpen] = useState(false);
  const [duration, setDuration] = useState<number | null>(1600);
  const [ignoreBlur, setIgnoreBlur] = useState(false);
  const [events, setEvents] = useState<string[]>([]);

  return (
    <ThemeProvider>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? 'Hide' : 'Show'}
      </button>
      <button type="button" onClick={() => setDuration(600)}>
        Shorten
      </button>
      <button type="button" onClick={() => setDuration(null)}>
        Persist
      </button>
      <button type="button" onClick={() => setIgnoreBlur(!ignoreBlur)}>
        Toggle window pause
      </button>
      <output>{events.join(', ')}</output>
      <Snackbar
        message="File saved"
        action={<button type="button">Undo</button>}
        open={open}
        autoHideDuration={duration}
        disableWindowBlurListener={ignoreBlur}
        onClose={(event, reason) => setEvents((previous) => [...previous, `${reason}:${event}`])}
        onOpenChange={(next, event) => {
          setEvents((previous) => [...previous, `${next}:${event}`]);
          setOpen(next);
        }}
      />
    </ThemeProvider>
  );
}
