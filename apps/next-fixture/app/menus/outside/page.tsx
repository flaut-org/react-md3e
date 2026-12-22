'use client';

import { useState } from 'react';
import { Menu, MenuItem, ThemeProvider } from '@flaut-travel/react-md3e';

export default function OutsidePressPage() {
  const [veto, setVeto] = useState('close');
  const [modal, setModal] = useState(true);
  const [open, setOpen] = useState(false);
  const [requests, setRequests] = useState(0);
  const [actions, setActions] = useState(0);

  return (
    <ThemeProvider>
      <main>
        <label>
          Cancel outside press
          <select value={veto} onChange={(event) => setVeto(event.target.value)}>
            <option value="close">Return false from onClose</option>
            <option value="change">Return false from onOpenChange</option>
            <option value="prevent">Prevent default in onClose</option>
            <option value="none">Allow dismissal</option>
          </select>
        </label>
        <label>
          <input type="checkbox" checked={modal} onChange={(event) => setModal(event.target.checked)} />
          Modal
        </label>
        <Menu
          trigger={<button type="button">Commands</button>}
          modal={modal}
          key={veto}
          {...(veto === 'change' ? { open } : {})}
          onClose={(event, reason) => {
            if (reason === 'clickAway') {
              setRequests((count) => count + 1);

              if (veto === 'prevent') {
                event.preventDefault();
              }

              return veto !== 'close';
            }

            return true;
          }}
          onOpenChange={(next, event) => {
            if (!next && veto === 'change' && event.type !== 'keydown') {
              return false;
            }

            setOpen(next);

            return true;
          }}
        >
          <MenuItem>Alpha</MenuItem>
          <MenuItem>Beta</MenuItem>
        </Menu>
        <button type="button" onClick={() => setActions((count) => count + 1)}>
          Outside action
        </button>
        <p>
          Outside dismissal requests: <output data-testid="requests">{requests}</output>
        </p>
        <p>
          Outside actions: <output data-testid="actions">{actions}</output>
        </p>
      </main>
    </ThemeProvider>
  );
}
