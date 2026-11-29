import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BottomSheet, Button, TextField, ThemeProvider, Popover, PopoverClose } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const q = (key: string) => params.get(key);
const logs: unknown[] = [];
const log = (kind: string, extra: object = {}) => logs.push({ time: performance.now(), kind, ...extra });
(window as any).qa = { logs };
document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';
document.body.style.background = q('theme') === 'dark' ? '#151216' : '#fffbfe';
const dir = q('dir') === 'rtl' ? 'rtl' : 'ltr';
const style = document.createElement('style');
style.textContent = 'button,input{font:inherit}button{min-height:32px}#before,#after{display:block;margin:12px}.tall{min-height:200vh}.long p{padding:12px 0;margin:0}.labelled{display:flex;gap:12px;flex-wrap:wrap}';
document.head.append(style);

function ForwardedTrigger(props: React.ComponentPropsWithRef<'button'>) { return <button {...props} data-forwarded-trigger="yes" />; }

function App() {
  const [open, setOpen] = useState(q('default') === '1');
  const [count, setCount] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const finalRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const standard = q('standard') === '1';
  const controlled = q('controlled') === '1';
  const veto = q('veto');
  const long = q('long') === '1';
  const trigger = q('customTrigger') === '1' ? <ForwardedTrigger>Open audit sheet</ForwardedTrigger> : <Button>Open audit sheet</Button>;
  const panelProps = {
    'aria-label': 'Audit sheet',
    'ref': panelRef,
    'data-testid': 'panel',
    'data-native-check': 'forwarded',
    'hidden': q('hidden') === '1' || undefined,
    'variant': standard ? 'standard' as const : 'modal' as const,
    'trigger': trigger,
    'defaultOpen': !controlled && q('default') === '1',
    ...(controlled ? { open } : {}),
    'keepMounted': q('keep') === '1',
    'disableEscapeKeyDown': q('disableEscape') === '1',
    'disableSwipe': q('disableSwipe') === '1',
    'showDragHandle': q('handle') !== '0',
    'showCloseButton': q('close') !== '0',
    'closeText': 'Close audit sheet',
    'container': q('container') === '1' ? () => containerRef.current : undefined,
    'initialFocus': q('focus') === 'ref' ? fieldRef : q('focus') === 'false' ? false : undefined,
    'finalFocus': q('final') === 'ref' ? finalRef : q('final') === 'false' ? false : undefined,
    'onClose': (event: Event, reason: string) => {
      log('close', { reason, type: event.type, cancelable: event.cancelable, before: event.defaultPrevented });
      if (veto === 'close-false') return false;
      if (veto === 'close-prevent') event.preventDefault();
    },
    'onOpenChange': (next: boolean, event: Event) => {
      log('change', { next, type: event.type, cancelable: event.cancelable, before: event.defaultPrevented });
      if (!next && veto === 'change-false') return false;
      if (!next && veto === 'change-prevent') event.preventDefault();
      if (controlled && q('hold') !== '1' && !(veto === 'change-prevent' && !next)) setOpen(next);
    },
    'onOpenChangeComplete': (next: boolean) => log('complete', { next }),
    'header': <h2 data-testid="header" style={{ margin: 0, fontSize: q('font') === '2' ? 44 : 24 }}>Passenger preferences</h2>,
    'actions': <Button data-testid="action" onClick={() => log('action')}>Confirm passenger</Button>,
    'style': q('font') === '2' ? { fontSize: 32, lineHeight: 1.5 } : undefined,
  };
  (window as any).qa.setOpen = setOpen;
  (window as any).qa.panelRef = panelRef;
  const sheet = <BottomSheet {...panelProps}>
    <label className="labelled">Retained note<input ref={fieldRef} aria-label="Retained note" defaultValue="Initial note" /></label>
    <TextField label="Integrated passenger field" defaultValue="Passenger" fullWidth />
    <div data-base-ui-swipe-ignore="" data-testid="ignore" style={{ padding: 20, background: 'color-mix(in srgb, currentColor 8%, transparent)' }}>Swipe-ignore interactive region<input aria-label="Ignored control" /></div>
    {q('nested') === '1' && <>
      <BottomSheet aria-label="Child sheet" trigger={<Button>Open child sheet</Button>} header={<h3>Child preferences</h3>}><input aria-label="Child note" /></BottomSheet>
      <Popover aria-label="Nested help" trigger={<Button>Open help</Button>}><input aria-label="Help note" /><PopoverClose>Done help</PopoverClose></Popover>
    </>}
    {long && <div className="long">{Array.from({length: 24}, (_, i) => <p key={i}>Passenger option {i + 1}: readable supplementary description.</p>)}<Button data-testid="last" onClick={() => log('last')}>Last option</Button></div>}
  </BottomSheet>;
  return <ThemeProvider colorScheme={q('theme') === 'dark' ? 'dark' : 'light'} dir={dir} data-harness-version="bottom-sheet-v1" style={{ minHeight: '100vh', color: 'var(--md-sys-color-on-surface)', fontSize: q('font') === '2' ? 32 : 16 }}>
    <main className={q('pageScroll') === '1' ? 'tall' : undefined} style={{ padding: 12 }}>
      <h1 style={{ margin: 0, fontSize: 24 }}>BottomSheet independent QA</h1>
      <input id="before" aria-label="Before sentinel" placeholder="Before sheet" />
      <button data-testid="outside" onClick={() => { setCount(n => n + 1); log('outside'); }}>Outside count {count}</button>
      <button data-testid="program-open" onClick={() => setOpen(true)}>Programmatic open</button>
      <input ref={finalRef} data-testid="final" aria-label="Final target" />
      <div data-testid="constraint" style={q('constrained') === '1' ? { width: 240, height: 150, overflow: 'hidden', border: '1px solid' } : undefined}>{sheet}<div data-testid="after-sheet">Following layout sentinel</div></div>
      <div ref={containerRef} data-testid="custom-container" />
      <input id="after" aria-label="After sentinel" placeholder="After sheet" />
      <div data-testid="native-hidden" hidden={q('hidden') === '1'}>Bare native hidden control</div>
      <div id="forced-auto" style={{ color: 'rgb(220, 10, 10)', background: 'rgb(10, 220, 10)', forcedColorAdjust: 'auto' }}>Native auto colors</div>
      <div id="forced-none" style={{ color: 'rgb(220, 10, 10)', background: 'rgb(10, 220, 10)', forcedColorAdjust: 'none' }}>Native none colors</div>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
