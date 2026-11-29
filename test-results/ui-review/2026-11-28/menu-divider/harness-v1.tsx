import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, MenuItem, MenuDivider, Dialog, DialogTitle, DialogContent, ThemeProvider } from '@flaut-travel/react-md3e';
import { MenuDivider as SubpathDivider } from '@flaut-travel/react-md3e/menu';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from './themes.json';

const params = new URLSearchParams(location.search);
const large = params.has('large');
const rtl = params.has('rtl');
const width = Number(params.get('width') || 240);
const theme = large ? themes.large : params.has('standard') ? themes.standard : themes.expressive;
const long = params.has('long');
const scroll = params.has('scroll');
const log = (event: string) => {
  const qa = window as any;
  qa.qaEvents.push({ event, at: performance.now(), focused: document.activeElement?.id || document.activeElement?.getAttribute('data-testid') });
};
(window as any).qaEvents = [];
(window as any).qaRefs = {};

function App() {
  const [hidden, setHidden] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <ThemeProvider
      theme={theme as any}
      colorScheme={params.has('dark') ? 'dark' : 'light'}
      dir={rtl ? 'rtl' : 'ltr'}
      data-harness-version="mdv1"
      style={{ minHeight: '100vh', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }}
    >
      <main>
        <h1 style={{ fontSize: 22 }}>MenuDivider independent QA</h1>
        <p>Static separator, native hidden control, bounded menu integration.</p>
        <label>Before <input id="sentinel-before" /></label>
        <div className="controls">
          <Menu
            trigger={<button id="main-opener">Open commands</button>}
            data-testid="main-popup"
            style={{ width, maxHeight: scroll ? 270 : undefined }}
            variant={params.has('vibrant') ? 'vibrant' : 'standard'}
            onOpenChange={(open) => log(`main-open:${open}`)}
          >
            <MenuItem data-testid="before-row" onClick={() => log('before-action')}>
              {long ? 'Review the complete document before publishing' : 'Before separator'}
            </MenuItem>
            <MenuDivider
              id="main-separator"
              data-testid="main-divider"
              data-owner="MenuDivider"
              className="consumer-divider-marker"
              title="Command group boundary"
              ref={(node) => { (window as any).qaRefs.main = node?.id || null; }}
              onClick={() => log('divider-click')}
            />
            <MenuItem data-testid="after-row" onClick={() => log('after-action')}>
              {long ? 'Export the final version with accessible formatting' : 'After separator'}
            </MenuItem>
            {scroll ? Array.from({ length: 9 }, (_, i) => <MenuItem key={i}>Additional command {i + 1}</MenuItem>) : null}
          </Menu>
          <button id="hidden-toggle" onClick={() => setHidden((value) => !value)}>Toggle native hidden</button>
          <button id="dialog-opener" onClick={() => setDialogOpen(true)}>Open bounded dialog</button>
        </div>
        <section aria-label="Native property controls">
          <div className="native-surface" id="static-parent">
            <div>Static before</div>
            <MenuDivider data-testid="static-divider" onClick={() => log('static-click')} />
            <div>Static after</div>
            <MenuDivider hidden={hidden} data-testid="hidden-divider" />
            <div hidden={hidden} data-testid="bare-hidden" style={{ height: 1, margin: '8px 12px', background: '#79747e' }} />
            <SubpathDivider data-testid="subpath-divider" aria-hidden="true" style={{ marginInline: 4 }} />
          </div>
        </section>
        <div className="controls" aria-label="Forced color controls">
          <div id="forced-auto" className="forced-control">Native auto color</div>
          <div id="forced-none" className="forced-control forced-none">Native preserved color</div>
        </div>
        <label>After <input id="sentinel-after" /></label>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} role="dialog" data-testid="bounded-dialog">
          <DialogTitle>Bounded separator integration</DialogTitle>
          <DialogContent>
            <div id="bounded-parent" style={{ width: 180, height: 100, overflow: 'hidden', transform: 'translateZ(0)', border: '1px dashed currentColor' }}>
              <Menu trigger={<button id="nested-opener">Nested commands</button>} data-testid="nested-popup" style={{ width: 180 }}>
                <MenuItem data-testid="nested-before">Nested before</MenuItem>
                <MenuDivider data-testid="nested-divider" />
                <MenuItem data-testid="nested-after" onClick={() => log('nested-after-action')}>Nested after</MenuItem>
              </Menu>
            </div>
            <button id="dialog-close" onClick={() => setDialogOpen(false)}>Close dialog</button>
          </DialogContent>
        </Dialog>
      </main>
    </ThemeProvider>
  );
}

document.addEventListener('focusin', (event) => log(`focus:${(event.target as HTMLElement)?.id || (event.target as HTMLElement)?.getAttribute('data-testid') || (event.target as HTMLElement)?.tagName}`));
createRoot(document.getElementById('root')!).render(<App />);
