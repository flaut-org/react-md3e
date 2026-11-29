import React, { useCallback, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { NavigationDrawer, NavigationItem, ThemeProvider, Popover, PopoverClose } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
const p = new URLSearchParams(location.search);
const log: unknown[] = [];
(window as any).__qa = { log, refs: {} };
const emit = (type: string, data: unknown) => { log.push({ type, data, time: performance.now() }); };
const icon = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4z M4 5l8 7 8-7" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>;
function App() {
  const [open, setOpen] = useState(false);
  const [hostShown, setHostShown] = useState(p.get('host') === 'early');
  const hostRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const finalRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const container = useCallback(() => hostRef.current, []);
  const standard = p.get('variant') === 'standard';
  const long = p.has('long');
  const direction = p.get('dir') === 'rtl' ? 'rtl' : 'ltr';
  const brand = p.get('brand') || 'material';
  const motion = p.get('motion') || 'expressive';
  const theme = { ...(themes as any)[brand], ...(motions as any)[motion], cssVariables: { ...(themes as any)[brand].cssVariables, ...(motions as any)[motion].cssVariables } };
  const selection = p.has('holdSelection') ? { value: 'inbox' } : { defaultValue: 'inbox' };
  const labels = long ? ['Inbox', 'International journeys and travel reservations across the entire world', ...Array.from({ length: 22 }, (_, i) => `Destination ${i + 3}`)] : ['Inbox', 'Saved', 'Settings'];
  const modal = {
    open, trigger: <button id="opener" type="button">Open drawer</button>,
    onOpenChange: (next: boolean, event: Event) => { emit('openChange', { next, event: event.type }); setOpen(next); },
    onOpenChangeComplete: (next: boolean) => emit('complete', next),
    onClose: (event: Event, reason: string) => { emit('close', { reason, event: event.type }); if (p.get('cancelClose') === 'prevent') { event.preventDefault(); } return !p.has('cancelClose'); },
    keepMounted: p.has('keepMounted'), disableEscapeKeyDown: p.has('disableEscape'), disableSwipe: p.has('disableSwipe'),
    ...(p.has('host') ? { container } : {}),
    ...(p.get('initial') === 'false' ? { initialFocus: false } : p.get('initial') === 'input' ? { initialFocus: inputRef } : {}),
    ...(p.has('final') ? { finalFocus: finalRef } : {}),
  };
  return <ThemeProvider data-harness-version="nd-v3" theme={theme} colorScheme={p.get('scheme') === 'dark' ? 'dark' : 'light'} dir={direction} style={{ minHeight: '100vh', fontFamily: 'Roboto, sans-serif' }}>
    <style>{`*{box-sizing:border-box}body{margin:0}button,input{font:inherit}main{padding:20px}#constrained{inline-size:${p.has('constrained') ? '180px' : '360px'};block-size:500px;overflow:hidden;outline:1px solid #888}#layout{display:flex;gap:16px;flex-direction:${standard ? "row" : "column"};max-inline-size:100%;min-inline-size:0}#constrained{max-inline-size:100%}input{max-inline-size:100%}#page-content{min-width:0;flex:1;padding:12px}#page-content p{max-width:600px}#late-host{position:relative;isolation:isolate} html{font-size:${p.has('large') ? '32px' : '16px'}}`}</style>
    <main>
      <h1>NavigationDrawer consumer QA</h1>
      <input id="before" aria-label="Before navigation" />
      <button id="outside" onClick={() => emit('outside', 'activated')}>Outside action</button>
      <button id="show-host" onClick={() => setHostShown(true)}>Mount custom host</button>
      <input id="final" ref={finalRef} aria-label="Final focus" />
      {hostShown && <div id="late-host" ref={hostRef} data-host="custom"/>}
      <div id="layout">
        <div id="constrained">
          <NavigationDrawer
            {...(standard ? { variant: 'standard' as const } : modal)}
            {...selection}
            aria-label="Mail destinations" id="qa-drawer" data-testid="qa-drawer" data-native-prop="forwarded"
            hidden={p.has('hidden')}
            ref={(node) => { rootRef.current = node; (window as any).__qa.refs.rootTag = node?.tagName; }}
            onChange={(event, next) => { emit('selection', { next, event: event.type }); return !p.has('cancelSelection'); }}
            header={<span>Mail navigation</span>}
            footer={<div style={{ display: 'grid', gap: 12 }}>
              <input ref={inputRef} aria-label="Drawer note" defaultValue="original" />
              <Popover aria-label="Drawer options" trigger={<button id="nested-trigger">More options</button>}><input aria-label="Nested note"/><PopoverClose>Close options</PopoverClose></Popover>
              {!standard && <button id="close-app" onClick={() => setOpen(false)}>Close drawer</button>}
            </div>}
          >
            {labels.map((label, i) => <NavigationItem key={i} value={i === 0 ? 'inbox' : `item-${i}`} icon={icon} badge={i === 0 ? '24' : undefined} data-testid={`item-${i}`}>{label}</NavigationItem>)}
            <NavigationItem value="disabled" icon={icon} disabled>Unavailable</NavigationItem>
          </NavigationDrawer>
        </div>
        <article id="page-content"><h2>Page content</h2><p>The modal should preserve this content and block activation until dismissed. Inline navigation sits beside it.</p><input id="after" aria-label="After navigation"/><div style={{ height: 1200 }}>Page scrolling control</div></article>
      </div>
      <nav id="native-hidden" aria-label="Bare hidden navigation" hidden={p.has('hidden')}><a href="#native">Native destination</a></nav>

      <output id="log" aria-label="Event log" style={{ display:'none' }}>{JSON.stringify(log)}</output>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
