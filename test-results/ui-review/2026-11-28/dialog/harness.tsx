import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import '@fontsource/roboto/700.css';

const query = new URLSearchParams(location.search);
const events: unknown[] = [];
(window as any).qaEvents = events;

function App() {
  const [open, setOpen] = useState(false);
  const [childOpen, setChildOpen] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const final = useRef<HTMLButtonElement>(null);
  const full = query.get('full') === 'true';
  const long = query.get('long') === 'true';
  const max = query.get('max');
  const close = (event: Event, reason: string) => {
    events.push({ type: 'close-request', reason, eventType: event.type, native: event instanceof Event });

    if (query.get('veto') !== 'true') {
      setOpen(false);
    }
  };

  return (
    <ThemeProvider colorScheme={query.get('theme') === 'dark' ? 'dark' : 'light'} dir={query.get('rtl') === 'true' ? 'rtl' : 'ltr'} style={{ minHeight: '1800px', padding: 16, boxSizing: 'border-box', fontFamily: 'Roboto, sans-serif', ...(query.get('large') === 'true' ? { '--md-sys-typescale-headline-small-size': '48px', '--md-sys-typescale-headline-small-line-height': '64px', '--md-sys-typescale-body-medium-size': '28px', '--md-sys-typescale-body-medium-line-height': '40px', '--md-sys-typescale-label-large-size': '28px', '--md-sys-typescale-label-large-line-height': '40px' } : {}) } as React.CSSProperties}>
      <h1 style={{ fontSize: 20 }}>Independent Dialog QA</h1>
      <p>Scenario: {location.search || 'basic'}</p>
      <div style={query.get('constrained') === 'true' ? { width: 120, height: 70, overflow: 'hidden', border: '2px solid red' } : {}}>
        <Button data-testid="opener" onClick={() => setOpen(true)}>Open dialog</Button>
        <Dialog
          data-testid="popup"
          open={open}
          onClose={close}
          role="dialog"
          fullScreen={full}
          fullWidth={query.get('wide') === 'true'}
          maxWidth={max === 'false' ? false : (max || undefined) as any}
          scroll={query.get('scroll') === 'body' ? 'body' : 'paper'}
          keepMounted={query.get('keep') === 'true'}
          disableEscapeKeyDown={query.get('disable') === 'true'}
          initialFocus={query.get('initial') === 'title' ? title : query.get('initial') === 'field' ? field : query.get('initial') === 'false' ? false : undefined}
          finalFocus={query.get('final') === 'target' ? final : undefined}
        >
          <DialogTitle ref={title} tabIndex={-1} data-testid="title">Save this collection?</DialogTitle>
          <DialogContent data-testid="content" dividers={long}>
            <DialogContentText>Keep your favorite journeys together so you can find them later.</DialogContentText>
            <form id="qa-form" onSubmit={(event) => { event.preventDefault(); events.push({ type: 'submit' }); }}>
              <label htmlFor="name">Collection name</label>
              <input id="name" data-testid="field" ref={field} defaultValue="Summer journeys" style={{ display: 'block', maxWidth: '100%', boxSizing: 'border-box' }} />
              <Button data-testid="submit" type="submit">Submit name</Button>
            </form>
            <Button data-testid="child-opener" onClick={() => setChildOpen(true)}>Open nested confirmation</Button>
            {long && Array.from({ length: 20 }, (_, index) => <p key={index}>Journey {index + 1}: ordinary prose must reflow and remain readable while the title and actions stay available. No deliberate two-dimensional content is included here.</p>)}
            <Dialog data-testid="child-popup" open={childOpen} onClose={(event, reason) => { events.push({ type: 'child-close-request', reason, eventType: event.type }); setChildOpen(false); }}>
              <DialogTitle>Discard changes?</DialogTitle>
              <DialogContent><DialogContentText>The parent task must remain active after this closes.</DialogContentText></DialogContent>
              <DialogActions><Button data-testid="child-cancel" onClick={() => setChildOpen(false)}>Keep editing</Button></DialogActions>
            </Dialog>
          </DialogContent>
          <DialogActions data-testid="actions">
            <Button data-testid="cancel" variant="text" onClick={() => setOpen(false)}>Cancel</Button>
            <Button data-testid="confirm" variant="text" onClick={() => { events.push({ type: 'confirm' }); setOpen(false); }}>Save collection</Button>
          </DialogActions>
        </Dialog>
      </div>
      <button data-testid="final-target" ref={final}>Alternate final focus</button>
      <button data-testid="background" onClick={() => events.push({ type: 'background-activated' })}>Background action</button>
      <p>Background scroll filler</p>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
