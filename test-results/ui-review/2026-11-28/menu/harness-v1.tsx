import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Menu, MenuItem, MenuCheckboxItem, MenuRadioGroup, MenuRadioItem, MenuGroup, MenuDivider, MenuSubmenu, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const p = new URLSearchParams(location.search);
const events: any[] = [];
const log = (kind: string, extra: any = {}) => events.push({ kind, ...extra, time: performance.now(), focus: document.activeElement?.getAttribute('data-testid') || document.activeElement?.textContent?.slice(0, 50) });
const api: any = { events, version: 'menu-v1' };
(window as any).qaMenu = api;
const cancel = (event: Event, stage: string, reason?: string) => {
  if (p.get('cancel') === stage || p.get('cancel') === `${stage}:${reason}`) {
    if (p.get('prevent') === 'true') {
      event.preventDefault();
      return;
    }
    return false;
  }
};

function AuditMenu() {
  const [open, setOpen] = useState(p.get('initial') === 'true');
  const final = useRef<HTMLButtonElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const controlled = p.has('controlled');
  const group = p.get('layout') === 'grouped';
  const empty = p.get('content') === 'empty';
  const unavailable = p.get('content') === 'disabled';
  api.setOpen = setOpen;
  api.triggerRef = triggerRef;
  const choose = (label: string) => log('action', { label });
  const rows = p.get('content') === 'long' ? Array.from({ length: 40 }, (_, i) => <MenuItem key={i} data-testid={`row-${i}`} onClick={() => choose(`Command ${i + 1}`)}>Command {i + 1}</MenuItem>) : empty ? [] : [
    <MenuItem key="alpha" data-testid="alpha" disabled={unavailable} leading="☆" onClick={() => choose('Alpha')}><span data-testid="label-alpha">{p.has('longlabel') ? 'A very long localized command label that should wrap without losing its readable text or focus target' : 'Alpha action'}</span></MenuItem>,
    <MenuItem key="disabled" data-testid="disabled-item" disabled onClick={() => choose('Disabled')}>Unavailable action</MenuItem>,
    <MenuItem key="beta" data-testid="beta" disabled={unavailable} supportingText={p.has('longlabel') ? 'Supporting information must remain available when text is enlarged and the viewport is narrow.' : 'A helpful description'} trailing="⌘B" onClick={() => choose('Beta')}>Beta action</MenuItem>,
  ];
  const controls = <>
    <MenuCheckboxItem data-testid="check" defaultChecked={false} disabled={unavailable} onChange={(_, checked) => log('check', { checked })}>Show grid</MenuCheckboxItem>
    <MenuRadioGroup label="View" defaultValue="list"><MenuRadioItem value="list">List view</MenuRadioItem><MenuRadioItem value="grid">Grid view</MenuRadioItem></MenuRadioGroup>
    <MenuSubmenu label="More actions" data-testid="submenu" disabled={unavailable}><MenuItem data-testid="child" onClick={() => choose('Child')}>Child command</MenuItem></MenuSubmenu>
    <MenuItem data-testid="omega" disabled={unavailable} onClick={() => choose('Omega')}>Omega action</MenuItem>
  </>;
  const triggerStyle: React.CSSProperties = p.has('edge') ? { position: 'fixed', ...(p.get('edge')?.includes('right') ? { right: 12 } : { left: 12 }), ...(p.get('edge')?.includes('bottom') ? { bottom: 12 } : { top: 12 }) } : {};
  const trigger = p.get('trigger') === 'native' ? <button ref={triggerRef} data-testid="trigger" style={triggerStyle} onClick={() => log('triggerClick')}>Menu actions</button> : <Button ref={triggerRef} data-testid="trigger" style={triggerStyle} onClick={() => log('triggerClick')}>Menu actions</Button>;
  return <>
    <button data-testid="before" onClick={() => log('beforeClick')}>Before control</button>
    <div ref={anchor} data-testid="separate-anchor" style={{ width: 120, height: p.has('anchor') ? 25 : 0, marginInlineStart: p.has('anchor') ? 140 : 0 }} />
    <Menu data-testid="menu" className="audit-menu" title="Menu audit surface"
      trigger={trigger} {...(controlled ? { open } : { defaultOpen: p.get('initial') === 'true' })}
      onOpenChange={(next, event) => { log('openChange', { next, type: event.type, prevented: event.defaultPrevented }); const result = cancel(event, 'open'); if (result === false || event.defaultPrevented) { return result; } if (controlled && p.get('controlled') !== 'hold') { setOpen(next); } }}
      onClose={(event, reason) => { log('close', { reason, type: event.type, prevented: event.defaultPrevented }); return cancel(event, 'close', reason); }}
      disabled={p.get('disabled') === 'true'} loopFocus={p.get('loop') !== 'false'} modal={p.get('modal') !== 'false'}
      keepMounted={p.get('keep') !== 'false'} layout={group ? 'grouped' : 'standard'} variant={p.get('variant') === 'vibrant' ? 'vibrant' : 'standard'} density={Number(p.get('density') || 0) as any}
      placement={(p.get('placement') || 'bottom-start') as any} positionMethod={p.get('position') === 'absolute' ? 'absolute' : 'fixed'}
      {...(p.has('anchor') ? { anchorEl: anchor } : {})}
      {...(p.has('container') ? { container: () => container.current } : {})}
      {...(p.has('final') ? { finalFocus: final } : {})}>
      {group ? <><MenuGroup label="Main actions">{rows}</MenuGroup>{!empty && <MenuGroup label="Settings">{controls}</MenuGroup>}</> : <>{rows}{!empty && p.get('content') !== 'long' && <><MenuDivider />{controls}</>}</>}
    </Menu>
    <button ref={final} data-testid="after" onClick={() => log('afterClick')}>After control</button>
    <div ref={container} data-testid="custom-container" style={{ '--md-sys-color-surface-container-low': '#d4f0e0', position: p.has('container') ? 'relative' : undefined } as React.CSSProperties} />
  </>;
}

function App() {
  const [dialog, setDialog] = useState(false);
  const [popover, setPopover] = useState(false);
  const scale = p.get('scale') === '2' ? { '--md-sys-typescale-label-large-size': '28px', '--md-sys-typescale-label-large-line-height': '40px', '--md-sys-typescale-body-small-size': '24px', '--md-sys-typescale-body-small-line-height': '32px' } : {};
  const content = <div data-testid="constraint" style={p.has('constrained') ? { width: 200, height: 80, overflow: 'hidden', transform: 'translateX(0)', position: 'relative' } : {}}><AuditMenu /></div>;
  return <ThemeProvider data-harness-version="menu-v1" colorScheme={p.get('scheme') === 'dark' ? 'dark' : 'light'} dir={p.get('dir') === 'rtl' ? 'rtl' : 'ltr'} style={{ ...scale, minHeight: '100vh', boxSizing: 'border-box', padding: p.has('edge') ? 16 : 64, fontFamily: 'Roboto, sans-serif' } as React.CSSProperties}>
    <main><h1 style={{ fontSize: 22 }}>Menu root audit</h1>
      {p.get('parent') === 'dialog' ? <><Button data-testid="parent-trigger" onClick={() => setDialog(true)}>Open dialog</Button><Dialog data-testid="parent" open={dialog} onClose={(_, reason) => { log('dialogClose', { reason }); setDialog(false); }}><DialogTitle>Nested menu task</DialogTitle><DialogContent>{content}</DialogContent></Dialog></> : p.get('parent') === 'popover' ? <Popover data-testid="parent" aria-label="Parent popover" trigger={<Button data-testid="parent-trigger">Open popover</Button>} open={popover} onOpenChange={setPopover}>{content}</Popover> : content}
      <div data-testid="neighbor" style={{ marginTop: 40, border: '1px solid currentColor', padding: 8 }}>Stable neighboring content</div>
      <div style={{ height: p.has('scrollpage') ? 1800 : 10 }} />
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
