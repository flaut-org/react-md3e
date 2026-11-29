import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Dialog, DialogTitle, DialogContent, Menu, MenuCheckboxItem, MenuItem, MenuSubmenu, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const p = new URLSearchParams(location.search);
const mode = p.get('mode') || 'state';
const dir = p.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const scheme = p.get('scheme') || 'light';
const variant = p.get('variant') === 'vibrant' ? 'vibrant' : 'standard';
const density = Number(p.get('density') || 0) as 0 | -1 | -2 | -3;
const width = Number(p.get('width') || 280);
const scale = Number(p.get('scale') || 1);
window.qaEvents = [];
const log = (id, type, event, checked?) => { window.qaEvents.push({ id, type, checked, defaultPrevented: event.defaultPrevented, eventType: event.type, at: performance.now() }); };
function App() {
  const [live, setLive] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const basic = <MenuCheckboxItem id="basic" data-testid="basic" disableRipple={p.get("noRipple") === "1"} ref={el => { window.qaRef = el; }} leading={<span aria-label="decorative star">★</span>} trailing="Ctrl+B" supportingText="Shows the sidebar" onClick={e => log('basic','click',e)} onChange={(e,c) => log('basic','change',e,c)}><span id="primary-basic">Sidebar</span></MenuCheckboxItem>;
  const compact = <>{basic}<MenuCheckboxItem id="initial" defaultChecked onChange={(e,c) => log('initial','change',e,c)}>Bookmarks</MenuCheckboxItem><MenuCheckboxItem id="disabled" disabled onClick={e => log('disabled','click',e)} onChange={(e,c) => log('disabled','change',e,c)}>Disabled setting</MenuCheckboxItem><MenuCheckboxItem id="last" textValue="Zebra" onChange={(e,c) => log('last','change',e,c)}><span>Zebra setting</span></MenuCheckboxItem></>;
  const state = <>{compact}
    <MenuCheckboxItem id="frozen" checked={false} onChange={(e,c) => log('frozen','change',e,c)}>Frozen preference</MenuCheckboxItem>
    <MenuCheckboxItem id="live" checked={live} onChange={(e,c) => { log('live','change',e,c); setLive(c); }}>Live preference</MenuCheckboxItem>
    <MenuCheckboxItem id="change-false" closeOnClick onChange={(e,c) => { log('change-false','change',e,c); return false; }}>Change returns false</MenuCheckboxItem>
    <MenuCheckboxItem id="change-prevent" closeOnClick onChange={(e,c) => { e.preventDefault(); log('change-prevent','change',e,c); }}>Change prevents default</MenuCheckboxItem>
    <MenuCheckboxItem id="click-false" closeOnClick onClick={e => { log('click-false','click',e); return false; }} onChange={(e,c) => log('click-false','change',e,c)}>Click returns false</MenuCheckboxItem>
    <MenuCheckboxItem id="click-prevent" closeOnClick onClick={e => { e.preventDefault(); log('click-prevent','click',e); }} onChange={(e,c) => log('click-prevent','change',e,c)}>Click prevents default</MenuCheckboxItem>
    <MenuCheckboxItem id="close" closeOnClick onChange={(e,c) => log('close','change',e,c)}>Close after checking</MenuCheckboxItem>
  </>;
  const layout = <><MenuCheckboxItem id="long" leading="★" trailing={p.get('longShortcut') === '1' ? 'Ctrl+Shift+Alt+N' : '⌘B'} supportingText="Workspace navigation" onChange={(e,c) => log('long','change',e,c)}><span id="primary-long">Show sidebar</span></MenuCheckboxItem><MenuCheckboxItem id="wrap" defaultChecked supportingText="التفضيلات المحفوظة وخيارات الصفحة">إظهار الإشارات المرجعية للوجهات المفضلة</MenuCheckboxItem>{basic}</>;
  const hidden = <><MenuCheckboxItem id="hidden-item" hidden onChange={(e,c) => log('hidden-item','change',e,c)}>Hidden preference</MenuCheckboxItem>{basic}<MenuCheckboxItem id="last">Last setting</MenuCheckboxItem></>;
  const menu = <Menu id="audit-menu" aria-label="Workspace settings" trigger={<Button id="opener">Workspace settings</Button>} variant={variant} density={density} dir={dir} style={p.get("defaultWidth") === "1" ? undefined : { width }} keepMounted={p.get('keep') !== 'false'} onOpenChange={(o,e) => log('menu',o ? 'open' : 'close',e)}>
    {mode === 'cancel' ? <MenuCheckboxItem id="candidate" closeOnClick={p.get('close') === 'true'} onClick={e => { log('candidate','click',e); if(p.get('cancel') === 'click-false') return false; if(p.get('cancel') === 'click-prevent') e.preventDefault(); }} onChange={(e,c) => { log('candidate','change',e,c); if(p.get('cancel') === 'change-false') return false; if(p.get('cancel') === 'change-prevent') e.preventDefault(); }}>Candidate setting</MenuCheckboxItem> : mode === 'state' ? state : mode === 'layout' ? layout : mode === 'hidden' ? hidden : mode === 'nested' ? <><MenuSubmenu label="Formatting"><MenuCheckboxItem id="nested" defaultChecked onChange={(e,c) => log('nested','change',e,c)}>Emphasis</MenuCheckboxItem></MenuSubmenu>{basic}</> : compact}
  </Menu>;
  return <ThemeProvider dir={dir} style={{ colorScheme: scheme, minHeight: '100vh', padding: 20, fontFamily: 'Roboto, sans-serif', '--md-sys-typescale-label-large-size': `${14*scale}px`, '--md-sys-typescale-label-large-line-height': `${20*scale}px`, '--md-sys-typescale-body-small-size': `${12*scale}px`, '--md-sys-typescale-body-small-line-height': `${16*scale}px` }} data-harness-version="menu-checkbox-v4">
    <h1 style={{fontSize:22}}>MenuCheckboxItem independent QA</h1><input id="before" aria-label="Before menu" />
    {mode === 'nested' ? <><Button id="dialog-opener" onClick={() => setDialogOpen(true)}>Open audit dialog</Button><Dialog open={dialogOpen} role="dialog" onClose={() => setDialogOpen(false)}><DialogTitle>Audit dialog</DialogTitle><DialogContent>{menu}<input id="dialog-after" aria-label="After nested menu" /></DialogContent></Dialog></> : <div id="constraint" style={{ width:p.get('plain') === '1' ? 'auto' : 220, height:p.get('plain') === '1' ? 'auto' : 90, overflow:p.get('plain') === '1' ? 'visible' : 'hidden', transform:'translateZ(0)' }}>{menu}</div>}
    <input id="after" aria-label="After menu" /><button id="native-button">Bare button</button><div id="bare-hidden" hidden tabIndex={0}>Bare hidden</div><div id="bare-visible" tabIndex={0}>Bare visible</div>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
