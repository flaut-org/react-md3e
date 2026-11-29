import React, { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Dialog, Popover, PopoverClose, ThemeProvider } from '@flaut-travel/react-md3e';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Popover as BasePopover } from '@base-ui/react/popover';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const p = new URLSearchParams(location.search);
const mode = p.get('mode') || 'basic';
const log = (kind: string, extra: Record<string, unknown> = {}) => {
  (window as any).qa.events.push({ kind, at: performance.now(), ...extra });
};
(window as any).qa = { events: [], containerCalls: [], version: 'popover-v2' };
const NativeTrigger = forwardRef<HTMLButtonElement, React.ComponentProps<'button'>>((props, ref) => <button {...props} ref={ref} />);

function LateHost() {
  const [ready, setReady] = useState(false);
  useEffect(() => { const id = setTimeout(() => setReady(true), 200); return () => clearTimeout(id); }, []);
  return ready ? <ThemeProvider colorScheme="dark"><div id="late-host" data-testid="late-host" /></ThemeProvider> : null;
}

function SourceNested() {
  const [parent, setParent] = useState(false);
  return <div data-harness-version="popover-v2"><button id="outer-opener" onClick={() => setParent(true)}>Open source parent</button><BaseDialog.Root open={parent} onOpenChange={(next, details) => { log('sourceParentChange', { next, reason: details.reason }); setParent(next); }}><BaseDialog.Portal><BaseDialog.Backdrop style={{ position: 'fixed', inset: 0, background: '#0004' }} /><BaseDialog.Popup aria-label="Source parent" style={{ position: 'fixed', left: 200, top: 180, width: 500, padding: 24, background: 'white' }}><input aria-label="Source parent note" /><BasePopover.Root onOpenChange={(next, details) => log('sourceChildChange', { next, reason: details.reason })}><BasePopover.Trigger id="options-trigger">Source child</BasePopover.Trigger><BasePopover.Portal><BasePopover.Positioner sideOffset={8}><BasePopover.Popup aria-label="Source child" role="dialog" data-testid="popup" style={{ width: 320, padding: 16, background: '#eee' }}><input aria-label="Source child note" /><BasePopover.Close>Done</BasePopover.Close></BasePopover.Popup></BasePopover.Positioner></BasePopover.Portal></BasePopover.Root><button onClick={() => setParent(false)}>Parent done</button></BaseDialog.Popup></BaseDialog.Portal></BaseDialog.Root></div>;
}

function App() {
  const [open, setOpen] = useState(p.get('controlled') === 'stickyopen');
  const [count, setCount] = useState(0);
  const [grow, setGrow] = useState(mode === 'long');
  const [parent, setParent] = useState(false);
  const [hostRevision, setHostRevision] = useState(0);
  (window as any).qa.setOpen = setOpen;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLInputElement>(null);
  const finalRef = useRef<HTMLInputElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const customHost = useCallback(() => {
    const el = document.getElementById(mode === 'late' ? 'late-host' : 'custom-host');
    (window as any).qa.containerCalls.push({ at: performance.now(), found: Boolean(el), hostRevision });
    return el;
  }, [hostRevision]);
  const brand = (p.get('brand') || 'material') as keyof typeof themes;
  const selectedMotion = (p.get('motion') || 'expressive') as keyof typeof motionSchemes;
  const base = themes[brand];
  const motion = motionSchemes[selectedMotion];
  const theme = { ...base, ...motion, cssVariables: { ...base.cssVariables, ...motion.cssVariables } } as any;
  const edge = p.get('edge');
  const edgeStyle: React.CSSProperties = edge ? {
    position: 'fixed', ...(edge.includes('bottom') ? { bottom: 12 } : { top: 12 }),
    ...(edge.includes('right') ? { right: 12 } : { left: 12 }),
  } : { marginTop: 100, marginInlineStart: mode === 'long' ? 0 : 160 };
  const triggerProps = { ref: triggerRef, id: 'options-trigger', disabled: p.has('triggerDisabled'),
    'data-testid': 'trigger', onClick: () => log('triggerClick'), children: 'Toggle options',
    style: { width: p.has('wide') ? 280 : 150, minHeight: 40 } };
  const trigger = p.has('native') ? <button {...triggerProps} /> : <NativeTrigger {...triggerProps} />;
  const onChange = (next: boolean, event: Event) => {
    log('change', { next, nativeEvent: event instanceof Event, eventType: event.type, cancelable: event.cancelable, defaultPrevented: event.defaultPrevented });
    if (p.get('veto') === 'change-false' && !next) { return false; }
    if (p.get('veto') === 'change-prevent' && !next) { event.preventDefault(); }
    if (p.get('controlled') === 'live') { setOpen(next); }
    return undefined;
  };
  const onClose = (event: Event, reason: string) => {
    log('close', { reason, nativeEvent: event instanceof Event, eventType: event.type, cancelable: event.cancelable });
    if (p.get('veto') === 'close-false') { return false; }
    if (p.get('veto') === 'outside-false' && ['clickAway', 'focusOut'].includes(reason)) { return false; }
    if (p.get('veto') === 'close-prevent') { event.preventDefault(); }
    return undefined;
  };
  const mainPopover = <Popover
    trigger={trigger} aria-label="Options panel" id="options-panel" data-testid="popup" ref={popupRef}
    {...(p.has('controlled') ? { open } : {})} defaultOpen={p.has('defaultOpen')}
    onOpenChange={onChange} onClose={onClose as any} disabled={p.has('disabled')}
    modal={mode === 'modal'} closeText="Dismiss options" keepMounted={p.has('keep')}
    placement={(p.get('placement') || 'bottom-start') as any} collisionStrategy={(p.get('strategy') || 'flip') as any}
    offset={p.has('offset') ? Number(p.get('offset')) : 8}
    collisionPadding={p.has('collision') ? Number(p.get('collision')) : 8}
    positionMethod={mode === 'absolute' ? 'absolute' : 'fixed'}
    anchorEl={mode === 'anchor' ? anchorRef : undefined}
    container={['custom', 'absolute', 'late'].includes(mode) ? customHost : undefined}
    matchAnchorWidth={p.has('match')} disablePadding={p.has('noPadding')}
    initialFocus={p.get('initial') === 'false' ? false : p.has('focus') ? noteRef : undefined}
    finalFocus={p.get('final') === 'false' ? false : p.has('focus') ? finalRef : undefined}
    disableEscapeKeyDown={p.has('disableEscape')}
    dir={p.get('explicitDir') as any || undefined} hidden={p.has('hidden')}
    style={{ ...(p.has('width') ? { width: Number(p.get('width')) } : {}), ...(p.has('large') ? { fontSize: '200%', lineHeight: 1.5 } : {}) }}
  >
    <h2 style={{ fontSize: 'inherit', margin: '0 0 12px' }}>Preferences</h2>
    <label style={{ display: 'block' }}>Native note<input ref={noteRef} data-testid="note" aria-label="Native note" defaultValue="Initial" style={{ boxSizing: 'border-box', width: '100%', font: 'inherit' }} /></label>
    <button data-testid="increment" onClick={() => { setCount(v => v + 1); log('increment'); }}>Increment</button>
    <output aria-live="polite" data-testid="count">{count}</output>
    <button onClick={() => { setGrow(v => !v); log('grow'); }}>Grow content</button>
    {grow && <div data-testid="long-content">{Array.from({ length: 18 }, (_, i) => <p key={i}>Long localized preference {i + 1}: transportation and accessibility requirements without truncated instructions.</p>)}</div>}
    {mode === 'nested' && <Popover trigger={<button id="inner-trigger">Inner options</button>} aria-label="Inner panel"><label>Inner note<input aria-label="Inner note" /></label><PopoverClose>Inner done</PopoverClose></Popover>}
    <PopoverClose variant="text" data-testid="done">Done</PopoverClose>
  </Popover>;

  useEffect(() => {
    document.documentElement.dataset.harnessVersion = 'popover-v2';
    (window as any).qa.refs = () => ({ trigger: triggerRef.current?.tagName, popup: popupRef.current?.tagName });
    const handle = (e: FocusEvent) => log(e.type, { target: (e.target as HTMLElement)?.id || (e.target as HTMLElement)?.getAttribute('aria-label') || (e.target as HTMLElement)?.tagName });
    document.addEventListener('focusin', handle);
    document.addEventListener('focusout', handle);
    return () => { document.removeEventListener('focusin', handle); document.removeEventListener('focusout', handle); };
  }, []);

  if (mode === 'source-nested') { return <SourceNested />; }

  return <ThemeProvider theme={theme} colorScheme={(p.get('scheme') || 'light') as any} dir={p.get('dir') || 'ltr'} data-harness-version="popover-v2">
    <style>{`html,body{margin:0;font-family:Roboto,Arial,sans-serif} body{min-height:1200px}main{padding:16px}button,input{font:inherit}button{min-height:32px}#sentinel{height:16px;background:#999;width:120px}#custom-box{position:relative;transform:translateZ(0);width:340px;height:280px;overflow:auto;border:2px solid #888;margin:16px}#custom-host{position:relative} .qa-row{display:flex;gap:8px;flex-wrap:wrap}`}</style>
    <main><h1 style={{ fontSize: 20 }}>Popover independent QA</h1><div id="sentinel" data-testid="sentinel" />
      <div className="qa-row"><input id="before" aria-label="Before sentinel" /><button id="outside" onClick={() => log('outsideClick')}>Outside action</button><input ref={finalRef} id="final" aria-label="Final target" /></div>
      <button id="code-open" onClick={() => { setOpen(true); log('codeOpen'); }}>Code open</button><button id="code-close" onClick={() => { setOpen(false); log('codeClose'); }}>Code close</button>
      <button onClick={() => setHostRevision(v => v + 1)}>Resolve new callback</button>
      <form id="form" onSubmit={e => { e.preventDefault(); log('submit'); }}>
        {mode === 'dialog' || mode === 'dialog-bare' ? <><button id="outer-opener" type="button" onClick={() => { log('parentOpen'); setParent(true); }}>Open parent</button><Dialog open={parent} role="dialog" aria-label="Parent dialog" onClose={(_e, reason) => { log('parentClose', { reason }); setParent(false); }}><h2>Parent dialog</h2><input aria-label="Parent note" />{mode === 'dialog-bare' ? <button id="options-trigger" type="button">Bare child action</button> : mainPopover}<button type="button" onClick={() => { log('parentDone'); setParent(false); }}>Parent done</button></Dialog></> :
         mode === 'absolute' ? <div id="custom-box">{mainPopover}<div id="custom-host" /><div style={{ height: 500 }} /></div> : <div id="trigger-box" style={edgeStyle}>{mainPopover}</div>}
        <button id="bare-button" type="button" onClick={() => log('bareClick')}>Bare control</button>
      </form>
      <input id="after" aria-label="After sentinel" />
      {mode === 'anchor' && <div ref={anchorRef} data-testid="separate-anchor" style={{ position: 'absolute', left: 420, top: 180, width: 220, height: 30, background: '#ddd' }}>Separate anchor</div>}
      {mode === 'custom' && <ThemeProvider colorScheme="dark"><div id="custom-host" data-testid="custom-host" /></ThemeProvider>}
      {mode === 'late' && <LateHost />}
      <div hidden={p.has('hidden')} id="bare-hidden"><input aria-label="Bare hidden note" /></div>
      <div id="forced-auto" style={{ backgroundColor: 'rgb(12, 34, 56)', color: 'rgb(211, 222, 233)', border: '1px solid', forcedColorAdjust: 'auto' }}>Native auto</div>
      <div id="forced-none" style={{ backgroundColor: 'rgb(12, 34, 56)', color: 'rgb(211, 222, 233)', border: '1px solid', forcedColorAdjust: 'none' }}>Native none</div>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
