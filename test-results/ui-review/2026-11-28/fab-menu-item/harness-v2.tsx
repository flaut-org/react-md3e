import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FabMenu, FabMenuItem, ThemeProvider, Dialog, DialogTitle, DialogContent, Button } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const q = new URLSearchParams(location.search);
const mode = q.get('mode') || 'basic';
const direction = q.get('dir') || 'ltr';
const scheme = q.get('scheme') || 'expressive';
const brand = q.get('brand') || 'material';
const color = q.get('color') || 'primary';
document.documentElement.dir = direction;
document.documentElement.style.fontSize = q.get('scale') === '2' ? '32px' : '16px';
const theme = { ...themes[brand], ...motions[scheme], cssVariables: { ...themes[brand].cssVariables, ...motions[scheme].cssVariables } };
const events = [];
window.audit = { version: 'fab-menu-item-v2', events, reset: () => events.splice(0), ref: null };
const log = (value) => events.push({ at: performance.now(), ...value });
const icon = (id = '') => <svg data-testid={`icon-${id}`} viewBox="0 0 24 24" aria-label="Unwanted icon name"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" /></svg>;
const callback = (id, cancel = '') => (event) => {
  log({ kind: 'action', id, type: event.type, trusted: event.nativeEvent.isTrusted, preventedBefore: event.defaultPrevented });
  if (cancel === 'prevent') {
    event.preventDefault();
    log({ kind: 'canceled', id, method: 'prevent', defaultPrevented: event.defaultPrevented });
  }
  if (cancel === 'false') {
    return false;
  }
};

function Host({ nested = false }) {
  const [open, setOpen] = useState(false);
  const labels = mode === 'corner' ? ['WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW', 'A readable second action'] : mode === 'short' ? ['A', 'B'] : mode === 'long'
    ? ['Create an unusually long document action with a descriptive localized label and complete contextual information', 'SupercalifragilisticexpialidociousSupercalifragilisticexpialidociousSupercalifragilisticexpialidocious']
    : direction === 'rtl'
      ? ['إنشاء مستند جديد وتحديث المعلومات', 'مجلد جديد']
      : ['Document', 'Folder'];
  const common = (id) => ({ id: `item-${id}`, 'data-testid': `item-${id}`, title: `Title ${id}`, 'data-forwarded': 'yes', ref: id === 'one' ? (node) => { window.audit.ref = node; } : undefined });
  let items = <>
    <FabMenuItem {...common('one')} icon={icon('one')} onClick={callback('one')}><span data-testid="label-one">{labels[0]}</span></FabMenuItem>
    <FabMenuItem {...common('two')} onClick={callback('two')} textValue={mode === 'long' ? 'Long compound label' : 'Folder'}><strong data-testid="label-two">{labels[1]}</strong></FabMenuItem>
  </>;
  if (['basic', 'controlled', 'nested', 'constrained', 'six'].includes(mode)) {
    items = <>{items}
      <FabMenuItem {...common('disabled')} icon={icon('disabled')} disabled onClick={callback('disabled')}>Archive unavailable</FabMenuItem>
      <FabMenuItem {...common('cancel')} icon={icon('cancel')} onClick={callback('cancel', 'false')}>Cancel action</FabMenuItem>
      <FabMenuItem {...common('prevent')} icon={icon('prevent')} onClick={callback('prevent', 'prevent')}>Prevent action</FabMenuItem>
      <FabMenuItem {...common('last')} icon={icon('last')} onClick={callback('last')}>Zebra export</FabMenuItem>
    </>;
  }
  if (mode === 'links') {
    items = <>
      <FabMenuItem {...common('one')} href="#item-destination" target="_self" rel="author" download={false} icon={icon('one')} onClick={callback('one')}><span data-testid="label-one">Visit destination</span></FabMenuItem>
      <FabMenuItem {...common('disabled')} href="#disabled-destination" disabled onClick={callback('disabled')}>Unavailable destination</FabMenuItem>
      <FabMenuItem {...common('cancel')} href="#cancel-destination" onClick={callback('cancel', 'prevent')}>Canceled destination</FabMenuItem>
    </>;
  }
  if (mode === 'hidden') {
    items = <>
      <FabMenuItem {...common('one')} icon={icon('one')} onClick={callback('one')}><span data-testid="label-one">First visible action</span></FabMenuItem>
      <FabMenuItem {...common('hidden')} hidden icon={icon('hidden')} onClick={callback('hidden')}>Hidden action</FabMenuItem>
      <FabMenuItem {...common('last')} onClick={callback('last')}>Last visible action</FabMenuItem>
    </>;
  }
  return <div data-testid={nested ? 'nested-host' : 'host'} style={{ position: 'relative', minHeight: nested ? 400 : 'min(650px, calc(100dvh - 90px))', border: '1px solid currentColor', margin: 16, transform: mode === 'constrained' ? 'translateZ(0)' : undefined, overflow: mode === 'constrained' ? 'hidden' : undefined, width: mode === 'constrained' ? 200 : undefined }}>
    <p style={{ margin: 16, fontSize: 14 }}>Independent FabMenuItem consumer · {mode}</p>
    <FabMenu label="Create actions" closeLabel="Close actions" icon={icon('toggle')} dir={direction} color={color}
      open={mode === 'controlled' ? open : undefined}
      onOpenChange={(next, event) => { log({ kind: 'open', next, type: event.type, prevented: event.defaultPrevented }); if (next || mode !== 'controlled') { setOpen(next); } }}
      onClose={(event, reason) => { log({ kind: 'close', reason, type: event.type }); }}
      menuProps={{ modal: true, 'data-testid': 'popup' }}
      style={{ position: 'absolute', insetInlineEnd: 16, bottom: 16 }}>
      {items}
    </FabMenu>
  </div>;
}

function App() {
  const [dialog, setDialog] = useState(false);
  return <ThemeProvider theme={theme} colorScheme={q.get('dark') === '1' ? 'dark' : 'light'} style={{ minHeight: '100dvh', backgroundColor: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }} data-harness-version="fab-menu-item-v2">
    <main>
      <button id="before">Before actions</button>
      {mode === 'nested' ? <><Button onClick={() => setDialog(true)}>Open dialog</Button><Dialog open={dialog} onClose={() => { log({ kind: 'dialogClose' }); setDialog(false); }}><DialogTitle>Nested action task</DialogTitle><DialogContent><Host nested /></DialogContent></Dialog></> : <Host />}
      <button id="after">After actions</button>
      <a id="native-link" href="#native-destination">Equivalent native destination</a>
      <div role="menu" aria-label="Native visibility control"><div id="native-hidden" role="menuitem" hidden onClick={() => log({ kind: 'native-hidden' })}>Native hidden action</div></div>
      <span id="item-destination">Destination</span>
      <span id="native-destination">Native destination</span>
      <output id="event-count">{mode}</output>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')).render(<App />);
