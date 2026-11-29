import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, MenuGroup, MenuItem, Button, ThemeProvider, Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const p = new URLSearchParams(location.search);
const grouped = p.get('layout') !== 'standard';
const numeric = p.get('label') === 'zero';
const rich = p.get('label') === 'rich';
const long = p.has('long');
const unbroken = p.has('unbroken');
const rtl = p.has('rtl');
const custom = p.has('custom');
const dark = p.has('dark');
const single = p.has('single');
const enlarged = p.has('enlarged');
const naming = p.get('name');
const initiallyHidden = p.has('hidden');
const nested = p.has('nested');
const constrained = p.has('constrained');
const events: unknown[] = [];
(window as any).qaEvents = events;
const log = (type: string, data = {}) => { events.push({ type, time: performance.now(), ...data }); };
const style = document.createElement('style');
style.textContent = `body{margin:0;font-family:Roboto,Arial,sans-serif}main{padding:24px;min-height:calc(100vh - 48px);background:${dark ? '#17151b' : '#f6f2fa'};color:${dark ? '#eee7f4' : '#201b25'}}.controls{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}.constraint{${constrained ? 'width:180px;height:66px;overflow:hidden;transform:translateX(0);border:2px solid #9060c0' : ''}}.native-colors{display:flex;gap:8px;padding:8px}.native-colors div{padding:6px;background:#bada55;color:#123456}.native-colors .none{forced-color-adjust:none}#external-name{display:none}.spacer{height:12px}`;
document.head.append(style);
function App() {
 const [hidden, setHidden] = useState(initiallyHidden);
 const [revision, setRevision] = useState(false);
 const [dialogOpen, setDialogOpen] = useState(false);
 const ref = useRef<HTMLDivElement>(null);
 useEffect(() => { (window as any).qaRef = () => ({ tag: ref.current?.tagName, id: ref.current?.id, className: ref.current?.className, hidden: ref.current?.hidden, connected: ref.current?.isConnected }); }, []);
 const labelText = revision ? 'Updated actions' : unbroken ? 'Dokumentenfreigabeberechtigungseinstellungen' : long ? rtl ? 'إجراءات المستندات والتصدير والمشاركة مع جميع أعضاء الفريق' : 'Document actions for editing exporting and sharing with everyone in this workspace' : 'Document actions';
 const label = naming ? undefined : numeric ? 0 : rich ? <><strong data-testid="caption1-text">Document</strong><span> actions</span></> : <span data-testid="caption1-text">{labelText}</span>;
 const native = { id: 'group-one', 'data-testid': 'group-one', 'data-forwarded': 'native', className: 'consumer-class', style: { scrollMarginTop: 7, ...(p.has('wrap') ? { overflowWrap: 'anywhere' } : {}) }, ref, hidden, ...(naming === 'aria' ? { 'aria-label': 'ARIA actions' } : naming === 'external' ? { 'aria-labelledby': 'external-name' } : {}), onClick: (e: React.MouseEvent) => log('group-click', { target: (e.target as HTMLElement).getAttribute('data-testid') || (e.target as HTMLElement).textContent }) };
 const items = unbroken ? ['Dokumentenfreigabeberechtigungseinstellungen', 'Bravo command'] : long ? Array.from({length: 5}, (_,i) => `Document command ${i+1}`) : ['Alpha command', 'Bravo command'];
 const menu = <Menu trigger={<Button data-testid="opener">Open grouped actions</Button>} layout={grouped ? 'grouped' : 'standard'} variant={p.has('vibrant') ? 'vibrant' : 'standard'} modal={false} data-testid="qa-menu" dir={rtl ? 'rtl' : 'ltr'} style={{ width: long ? 260 : 240 }} onOpenChange={(open) => log('open-change', { open })}>
  <MenuGroup {...native} label={label}>{items.map((item, i) => <MenuItem key={item} data-testid={`item-${i+1}`} onClick={() => log('action', { item })}>{item}</MenuItem>)}</MenuGroup>
  {!single && <MenuGroup data-testid="group-two" label={<span data-testid="caption2-text">{rtl ? 'المزيد من الإجراءات' : 'More actions'}</span>}><MenuItem data-testid="item-final" onClick={() => log('action', { item: 'final' })}>{rtl ? 'آخر إجراء' : 'Zulu final command'}</MenuItem></MenuGroup>}
 </Menu>;
 const themeStyle: any = { ...(enlarged ? {'--md-sys-typescale-label-medium-size': '24px', '--md-sys-typescale-label-medium-line-height': '32px', '--md-sys-typescale-label-large-size': '28px', '--md-sys-typescale-label-large-line-height': '40px'} : {}), ...(custom ? {'--md-sys-color-surface-container-low': '#e7f2dc', '--md-sys-color-on-surface': '#1b2910', '--md-sys-color-on-surface-variant': '#35452a', '--md-sys-color-tertiary-container': '#cee9ca', '--md-sys-color-on-tertiary-container': '#0c3514'} : {}) };
 return <ThemeProvider colorScheme={dark ? 'dark' : 'light'} style={themeStyle} dir={rtl ? 'rtl' : 'ltr'} data-harness-version="menu-group-v3"><main>
  <h1>MenuGroup QA</h1><div className="controls"><input aria-label="Before menu sentinel" data-testid="before" /><button data-testid="toggle-hidden" onClick={() => setHidden(v => !v)}>Toggle native hidden</button><button data-testid="update" onClick={() => setRevision(v => !v)}>Update caption</button></div>
  <span id="external-name">External actions</span>
  {nested ? <><Button data-testid="open-dialog" onClick={() => setDialogOpen(true)}>Open nested dialog</Button><Dialog data-testid="qa-dialog" open={dialogOpen} onClose={() => setDialogOpen(false)}><DialogTitle>Grouped actions dialog</DialogTitle><DialogContent><div className="constraint">{menu}</div></DialogContent></Dialog></> : <div className="constraint">{menu}</div>}
  <div className="spacer"/><input aria-label="After menu sentinel" data-testid="after" />
  <div id="bare-group" hidden={hidden} role="group" aria-label="Bare native group"><span>Bare caption</span><button onClick={() => log('bare-action')}>Bare action</button></div>
  <div className="native-colors"><div data-testid="forced-auto">Auto native colors</div><div className="none" data-testid="forced-none">None native colors</div></div>
 </main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
