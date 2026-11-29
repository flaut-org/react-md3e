import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs, TabList, Tab, TabPanel, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const params = new URLSearchParams(location.search);
const scenario = params.get('case') || 'state';
const events: any[] = [];
Object.assign(window, { __events: events });
const log = (id: string, event: Event, value: any, action?: string) => {
  const row = { id, value, type: event.type, cancelable: event.cancelable, before: event.defaultPrevented, action, time: performance.now() };
  events.push(row);
  if (action === 'prevent') { event.preventDefault(); }
  Object.assign(row, { after: event.defaultPrevented });
  if (action === 'false') { return false; }
};
const values = ['alpha', 'beta', 'gamma'];

function Group({ id, panelContent, listProps = {}, labels = ['Alpha', 'Beta section', 'Gamma'], values: keys = values, ...props }: any) {
  return <Tabs data-testid={id} {...props}>
    <TabList data-testid={`${id}-list`} aria-label={`${id} sections`} {...listProps}>
      {keys.map((value: any, index: number) => <Tab key={index} value={value} data-testid={`${id}-tab-${index}`}>{labels[index]}</Tab>)}
    </TabList>
    {keys.map((value: any, index: number) => <TabPanel key={index} value={value} data-testid={`${id}-panel-${index}`}>
      {panelContent || <div style={{ height: 70, padding: 8 }}>Content {String(value)} <input aria-label={`${id} ${String(value)} detail`} /></div>}
    </TabPanel>)}
  </Tabs>;
}

function StateCases() {
  const [controlled, setControlled] = useState<any>('alpha');
  const [disabled, setDisabled] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [allDisabled, setAllDisabled] = useState(false);
  return <>
    <section><h2>Controlled</h2><Group id="controlled" value={controlled} onChange={(e: Event,v: any) => { log('controlled',e,v); setControlled(v); }} />
      <button onClick={() => setControlled(null)}>Set controlled null</button><button onClick={() => setControlled('gamma')}>Set controlled gamma</button></section>
    <section><h2>Frozen controlled</h2><Group id="frozen" value="alpha" onChange={(e: Event,v: any) => log('frozen',e,v)} /></section>
    <section><h2>Canceled</h2><Group id="false" defaultValue="alpha" onChange={(e: Event,v: any) => log('false',e,v,'false')} /><Group id="prevent" defaultValue="alpha" onChange={(e: Event,v: any) => log('prevent',e,v,'prevent')} /></section>
    <section><h2>Defaults</h2><Group id="null" defaultValue={null} /><Group id="implicit" /><Group id="invalid" defaultValue="missing" /><Group id="numeric" defaultValue={0} values={[0, '0', 2]} labels={['Number zero','String zero','Number two']} /></section>
    <section><h2>Dynamic fallbacks cannot be vetoed</h2><Tabs data-testid="dynamic" defaultValue="alpha" onChange={(e,v) => log('dynamic',e,v,'false')}><TabList aria-label="Dynamic fallback" data-testid="dynamic-list">
      {!removed && <Tab value="alpha" disabled={disabled || allDisabled} data-testid="dynamic-tab-0">Alpha</Tab>}
      <Tab value="beta" disabled={allDisabled} data-testid="dynamic-tab-1">Beta</Tab><Tab value="gamma" disabled={allDisabled} data-testid="dynamic-tab-2">Gamma</Tab>
    </TabList>{values.map((v,i)=><TabPanel key={v} value={v} data-testid={`dynamic-panel-${i}`}>Dynamic {v}</TabPanel>)}</Tabs>
      <button onClick={() => setDisabled(true)}>Disable alpha</button><button onClick={() => setRemoved(true)}>Remove alpha</button><button onClick={() => setAllDisabled(true)}>Disable all</button>
    </section>
  </>;
}

function NestedCases() {
  const [outer, setOuter] = useState<any>('alpha');
  const [inner, setInner] = useState<any>('alpha');
  return <Tabs data-testid="outer" variant="primary" value={outer} onChange={(e,v)=>{ log('outer',e,v); setOuter(v); }}>
    <TabList aria-label="Outer sections"><Tab value="alpha">Outer Alpha</Tab><Tab value="beta">Outer Beta</Tab></TabList>
    <TabPanel value="alpha" keepMounted><Tabs data-testid="inner" variant="secondary" value={inner} onChange={(e,v)=>{ log('inner',e,v); setInner(v); }}>
      <TabList aria-label="Inner sections"><Tab value="alpha" data-testid="inner-alpha">Inner Alpha</Tab><Tab value="beta" data-testid="inner-beta">Inner Beta</Tab></TabList>
      <TabPanel value="alpha">Inner Alpha content<input aria-label="Inner retained input" defaultValue="kept" /></TabPanel><TabPanel value="beta">Inner Beta content</TabPanel>
    </Tabs></TabPanel><TabPanel value="beta">Outer Beta content</TabPanel>
  </Tabs>;
}

function DirectionCases() {
  const [dir, setDir] = useState<'ltr'|'rtl'>(params.get('initialDir') === 'rtl' ? 'rtl' : 'ltr');
  return <><button data-testid="toggle-dir" onClick={()=>setDir(d=>d==='ltr'?'rtl':'ltr')}>Toggle ancestor direction</button>
    <div dir={dir} data-testid="direction-parent"><Group id="inherited" defaultValue="alpha" listProps={{ selectionFollowsFocus: true }} /><div data-testid="native-dir">Native direction control: A B C</div></div>
    <Group id="explicit" dir={dir} defaultValue="alpha" listProps={{ selectionFollowsFocus: true }} />
    <output data-testid="direction-value">{dir}</output>
  </>;
}

function NativeCases() {
  const [hide, setHide] = useState(false);
  const [inert, setInert] = useState(false);
  const [submitted, setSubmitted] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  return <><button onClick={()=>setHide(v=>!v)}>Toggle hidden roots</button><button onClick={()=>setInert(v=>!v)}>Toggle inert roots</button><button onClick={()=>events.push({id:'ref', tag:ref.current?.tagName, class:ref.current?.className})}>Check root ref</button>
    <form onSubmit={e=>{e.preventDefault();setSubmitted(v=>v+1);}}><Group id="native" defaultValue="alpha" hidden={hide} inert={inert} ref={ref} className="native-probe" title="Root title" data-extra="forwarded" /><div data-testid="bare" hidden={hide} inert={inert}><button type="button">Bare control</button></div><input aria-label="Form text" name="probe" defaultValue="value"/><output data-testid="submissions">{submitted}</output></form>
    <button>Native keyboard button</button>
  </>;
}

function LayoutCases() {
  return <div data-testid="layout-ancestor" style={{ width: 240, maxWidth: '100%', overflow: 'hidden', border: '1px solid gray', marginBlock: 12 }}>
    <Group id="compact" defaultValue="alpha" labels={['Long localization label in Français', 'A second very long section label', 'Third']} />
    <Group id="scroll" defaultValue={0} values={[0,1,2,3,4,5]} labels={['Destination Montréal','Destination İstanbul','Destination Reykjavík','Destination กรุงเทพมหานคร','Destination Zürich','Destination 東京']} listProps={{scrollable:true,selectionFollowsFocus:true}} />
  </div>;
}

function OverlayCases() {
  const [open,setOpen] = useState(false);
  return <><button data-testid="open-dialog" onClick={()=>setOpen(true)}>Open Tabs dialog</button><Dialog open={open} onClose={()=>setOpen(false)} role="dialog" fullWidth><DialogTitle>Tabs integration</DialogTitle><DialogContent>
    <Group id="overlay" defaultValue="alpha" panelContent={<Popover aria-label="Nested tab options" trigger={<button>Open tab options</button>}><input aria-label="Popover field"/><button>Popover action</button></Popover>} />
    <button onClick={()=>setOpen(false)}>Close Tabs dialog</button>
  </DialogContent></Dialog></>;
}

function App() {
  const palette = params.get('theme') || 'material';
  const scheme = params.get('motion') || 'expressive';
  const base: any = (themes as any)[palette] || (themes as any).material;
  const selectedMotion: any = (motions as any)[scheme];
  const theme = {...base, motionScheme: scheme, motion: selectedMotion.motion, cssVariables: {...base.cssVariables, ...selectedMotion.cssVariables,
    ...(params.get('large')==='1'?{'--md-sys-typescale-title-small-size':'28px','--md-sys-typescale-title-small-line-height':'40px'}:{})}};
  return <ThemeProvider theme={theme} colorScheme={params.get('dark')==='1'?'dark':'light'} dir={params.get('rtl')==='1'?'rtl':'ltr'} data-harness-version="tabs-v1" style={{ minHeight:'100vh', fontSize: params.get('large')==='1'?'200%':undefined }}>
    <main style={{fontFamily:'Roboto, sans-serif',padding:16,maxWidth:900}}><h1>Tabs independent QA — {scenario}</h1><input aria-label="Before tabs" data-testid="before" />
      {scenario==='state'?<StateCases/>:scenario==='nested'?<NestedCases/>:scenario==='direction'?<DirectionCases/>:scenario==='native'?<NativeCases/>:scenario==='layout'?<LayoutCases/>:scenario==='overlay'?<OverlayCases/>:
        <Group id="motion" defaultValue="alpha" variant={params.get('variant')==='secondary'?'secondary':'primary'} style={{width:600,maxWidth:'100%'}} onChange={(e:Event,v:any)=>log('motion',e,v)} />}
      <input aria-label="After tabs" data-testid="after" />
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
