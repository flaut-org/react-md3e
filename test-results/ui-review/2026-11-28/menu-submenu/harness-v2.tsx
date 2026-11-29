import React, { useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Dialog, DialogTitle, DialogContent, ThemeProvider, Menu, MenuItem, MenuCheckboxItem, MenuSubmenu } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from './themes.json';
const q = new URLSearchParams(location.search);
const mode = q.get('mode') ?? 'base';
const direction = q.get('dir') ?? 'ltr';
const variant = q.get('variant') ?? 'standard';
const theme = q.get('theme') ?? 'default';
const density = Number(q.get('density') ?? '0');
const events: any[] = [];
const eventIds = new WeakMap<Event,number>();
let nextEventId = 1;
const info = (event: Event) => { if (!eventIds.has(event)) { eventIds.set(event,nextEventId++); } return {eventId:eventIds.get(event), cancelable:event.cancelable, trusted:event.isTrusted}; };
const log = (event: any) => { events.push({ at: performance.now(), ...event }); document.documentElement.dataset.events = String(events.length); };
function App() {
  const [open, setOpen] = useState(mode === 'holdOpen');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [hostVisible, setHostVisible] = useState(mode === 'earlyHost');
  const host = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const final = useRef<HTMLInputElement>(null);
  const stableContainer = useRef(() => host.current).current;
  const controlled = ['controlled', 'holdOpen', 'holdClosed'].includes(mode);
  const long = mode === 'long';
  const label = long ? 'Share this exceptionally long international travel document with another collaborator' : 'Share';
  useLayoutEffect(() => {
    Object.assign(window, { qa: { events, setOpen, setHostVisible, popup: () => popup.current, host: () => host.current,
      state: () => ({open,dialogOpen,hostVisible}), version: 'harness-v2' } });
  });
  const children = <>
    <MenuSubmenu label={<span data-testid="trigger-label">{label}</span>} textValue="Share" leading={<svg aria-hidden="true" width="20" height="20"><circle cx="10" cy="10" r="7" fill="currentColor" /></svg>}
      data-testid="child" id="qa-child-popup" title="Child popup title" data-qa-native="forwarded" ref={popup}
      open={controlled ? open : undefined} defaultOpen={mode === 'defaultOpen'}
      variant={q.get('override') === 'true' ? 'standard' : undefined} density={q.get('override') === 'true' ? -1 : undefined}
      keepMounted={q.get('keep') !== 'false'}
      container={['earlyHost','lateHost'].includes(mode) ? stableContainer : undefined}
      finalFocus={q.get('final') === 'true' ? final : undefined}
      aria-label={q.get('named') === 'true' ? 'Sharing commands' : undefined}
      hidden={q.get('hidden') === 'true' ? true : undefined}
      onOpenChange={(next,event) => { log({...info(event),scope:'child', kind:'change', next, type:event.type, key:(event as KeyboardEvent).key, prevented:event.defaultPrevented});
        if(mode === 'cancelOpen' && next) { return false; }
        if(mode === 'preventOpen' && next) { event.preventDefault(); log({...info(event),scope:'child',kind:'prevent',preventedAfter:event.defaultPrevented}); }
        if(mode === 'controlled') { setOpen(next); }
      }}
      onClose={(event,reason) => { log({scope:'child',kind:'close',reason,type:event.type,key:(event as KeyboardEvent).key,prevented:event.defaultPrevented});
        if(mode === 'cancelClose') { return false; }
        if(mode === 'preventClose') { event.preventDefault(); }
      }}>
      <MenuItem data-testid="copy" onClick={() => log({kind:'action',action:'copy'})}><span data-testid="glyph">Copy link</span></MenuItem>
      <MenuCheckboxItem data-testid="keep-details" defaultChecked onChange={(_event,checked) => log({kind:'selection',checked})}>Keep details</MenuCheckboxItem>
      <MenuSubmenu label="Export" data-testid="grandchild"><MenuItem onClick={() => log({kind:'action',action:'pdf'})}>PDF document</MenuItem><MenuItem>Text document</MenuItem></MenuSubmenu>
      {long ? Array.from({length:18},(_,i) => <MenuItem key={i} onClick={() => log({kind:'action',action:`long-${i}`})}>{i === 17 ? 'Last command' : `Command ${i + 1} with a long descriptive label to wrap`}</MenuItem>) : <MenuItem onClick={() => log({kind:'action',action:'zebra'})}>Zebra command</MenuItem>}
    </MenuSubmenu>
    <MenuSubmenu label="Disabled submenu" disabled data-testid="disabled-child"><MenuItem>Unavailable child</MenuItem></MenuSubmenu>
    <MenuItem onClick={() => log({kind:'action',action:'other'})}>Other command</MenuItem>
  </>;
  const root = <Menu trigger={<Button id="opener">Actions</Button>} data-testid="parent" variant={variant as any} density={density as any}
      onOpenChange={(next,event) => log({scope:'root',kind:'change',next,type:event.type})}
      onClose={(event,reason) => log({scope:'root',kind:'close',reason,type:event.type})}>{children}</Menu>;
  return <ThemeProvider data-harness-version="harness-v2" dir={direction} theme={theme === 'forest' ? themes.forest as any : theme === 'standard' ? themes.standard as any : undefined}
      colorScheme={q.get('dark') === 'true' ? 'dark' : 'light'} style={q.get('large') === 'true' ? {'--md-sys-typescale-label-large-size':'21px','--md-sys-typescale-label-large-line-height':'30px'} as any : undefined}>
    <main style={{minHeight:'100vh',padding:32,boxSizing:'border-box'}}>
      <h1>MenuSubmenu diagnostic</h1><input id="before" aria-label="Before menu" defaultValue="Before" />
      {mode === 'nested' ? <><Button id="dialog-opener" onClick={() => setDialogOpen(true)}>Open dialog</Button><Dialog open={dialogOpen} onClose={(_event,reason) => {log({scope:'dialog',kind:'close',reason});setDialogOpen(false);}}><DialogTitle>Nested command test</DialogTitle><DialogContent>{root}</DialogContent></Dialog></> :
      <div id="constraint" style={mode === 'constrained' ? {width:180,height:80,overflow:'hidden',transform:'translateZ(0)',border:'1px solid gray'} : q.get('edge') === 'right' ? {position:'fixed',right:16,bottom:60} : {display:'inline-block',margin:24}}>{root}</div>}
      <input id="after" aria-label="After menu" ref={final} defaultValue="After" />
      <div aria-label="native color controls"><button id="native">Native button</button><button style={{forcedColorAdjust:'none',background:'#345',color:'#fff'}}>Native forced none</button></div>
      <div hidden id="bare-hidden">Bare hidden div</div>
      {hostVisible && <ThemeProvider data-testid="custom-host-theme" theme={themes.forest as any} colorScheme="dark"><div ref={host} id="custom-host" /></ThemeProvider>}
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
