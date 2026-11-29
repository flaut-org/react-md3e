import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs, TabList, Tab, TabPanel, ThemeProvider, Badge, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const scene = params.get('scene') ?? 'basic';
const direction = params.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const scheme = params.get('scheme') === 'dark' ? 'dark' : 'light';
const brand = params.get('brand') ?? 'material';
const motion = params.get('motion') ?? 'expressive';
const width = Number(params.get('width') ?? 680);
const big = params.has('big');
const palette = themes[brand] ?? themes.material;
const spring = motionSchemes[motion] ?? motionSchemes.expressive;
const theme = { ...palette, ...spring, cssVariables: { ...palette.cssVariables, ...spring.cssVariables } };
window.qa = { version: 'tab-v3', events: [], refs: {} };
const log = (type, detail = {}) => window.qa.events.push({ time: performance.now(), type, ...detail });
const click = (id) => (event) => log('onClick', { id, nativeType: event.nativeEvent.type, defaultPrevented: event.defaultPrevented });
const change = (id) => (event, value) => log('onChange', { id, value, event: event.type, defaultPrevented: event.defaultPrevented });
const icon = <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16v16H4zM7 7v4h4V7zm6 0v4h4V7zM7 13v4h4v-4zm6 0v4h4v-4z" /></svg>;
const panel = (value, prefix = '') => <TabPanel key={value} value={value}><p>{prefix} Content {value}</p><input aria-label={`${prefix} panel ${value} input`} /></TabPanel>;
const defaults = ['one', 'two', 'three', 'four'];

function Basic({ id = 'basic', automatic = false, held = false, disabled = true }) {
  return <section id={`${id}-section`}><h2>{id}</h2><input id={`${id}-before`} aria-label={`${id} before`} />
    <Tabs {...(held ? { value: 'one' } : { defaultValue: 'one' })} onChange={change(id)} id={`${id}-root`}>
      <TabList aria-label={`${id} choices`} selectionFollowsFocus={automatic} id={`${id}-list`}>
        <Tab id={`${id}-one`} value="one" label="Flights" title="Choose Flights" data-consumer="forwarded" className="consumer-class" ref={(node) => { window.qa.refs[id] = node?.tagName; }} onClick={click(`${id}-one`)}>Ignored children</Tab>
        <Tab id={`${id}-two`} value="two" onClick={click(`${id}-two`)}>Hotels</Tab>
        <Tab id={`${id}-three`} value="three" disabled={disabled} onClick={click(`${id}-three`)}>Unavailable</Tab>
        <Tab id={`${id}-four`} value="four" disableRipple onClick={click(`${id}-four`)}>Rail</Tab>
      </TabList>
      {defaults.map((value) => panel(value, id))}
    </Tabs>
    <input id={`${id}-after`} aria-label={`${id} after`} />
  </section>;
}

function Presentation() {
  return <><Basic /><section><h2>Primary icons and badges</h2><Tabs defaultValue="a" id="stacked-root"><TabList id="stacked-list" aria-label="Stacked media">
    <Tab id="stacked-a" value="a" icon={icon} badge={<Badge badgeContent={2} />}>Video</Tab>
    <Tab id="stacked-b" value="b" icon={icon} badge={<span aria-label="3 updates" style={{ background: 'var(--md-sys-color-error)', color: 'var(--md-sys-color-on-error)', fontSize: 11, lineHeight: '16px', padding: '0 4px', borderRadius: 8 }}>3</span>}>Audio</Tab>
    </TabList>{panel('a')}{panel('b')}</Tabs></section>
    <section><h2>Secondary inline</h2><Tabs defaultValue="a" variant="secondary" id="inline-root"><TabList aria-label="Inline media" id="inline-list">
      <Tab id="inline-a" value="a" icon={icon} badge={<span aria-label="2 updates">2</span>}>Summary</Tab><Tab id="inline-b" value="b" icon={icon}>Reviews</Tab>
    </TabList>{panel('a')}{panel('b')}</Tabs></section>
    <section><h2>Icon only</h2><Tabs defaultValue={0}><TabList aria-label="Icon media" id="icon-list"><Tab id="icon-a" value={0} icon={icon} aria-label="Grid" /><Tab id="icon-b" value={1} icon={icon} aria-label="List" /></TabList>{panel(0)}{panel(1)}</Tabs></section>
    <section style={{ width: 280, maxWidth: '100%' }}><h2>Long labels fixed</h2><Tabs defaultValue="long" id="long-root"><TabList id="long-list" aria-label="Long destinations"><Tab id="long-a" value="long" icon={icon} iconPosition="start" badge={<span aria-label="2 updates">2</span>}>International destination flights</Tab><Tab id="long-b" value="next">Short trip</Tab><Tab id="long-c" value="last">Favorite destinations</Tab></TabList>{panel('long')}{panel('next')}{panel('last')}</Tabs></section>
  </>;
}

function Natives() {
  return <form id="native-form" onSubmit={(e) => { e.preventDefault(); log('submit'); }}><h2>Native interoperability</h2>
    <Basic id="form" />
    <Tabs defaultValue="visible"><TabList aria-label="Visibility control" id="hidden-list"><Tab id="hidden-tab" value="hidden" hidden onClick={click('hidden-tab')}>Hidden Tab</Tab><Tab id="visible-tab" value="visible">Visible Tab</Tab></TabList>{panel('hidden')}{panel('visible')}</Tabs>
    <button type="button" hidden id="hidden-native" onClick={click('hidden-native')}>Hidden native</button>
    <fieldset disabled id="disabled-fieldset"><legend>First legend <button type="button" id="legend-native" onClick={click('legend-native')}>Native legend</button><Tabs defaultValue="a"><TabList aria-label="Legend tabs"><Tab id="legend-tab-a" value="a">Legend A</Tab><Tab id="legend-tab-b" value="b" onClick={click('legend-tab-b')}>Legend B</Tab></TabList>{panel('a')}{panel('b')}</Tabs></legend>
      <button type="button" id="fieldset-native" onClick={click('fieldset-native')}>Native disabled by fieldset</button>
      <Tabs defaultValue="a"><TabList aria-label="Fieldset tabs"><Tab id="fieldset-tab-a" value="a">Fieldset A</Tab><Tab id="fieldset-tab-b" value="b" onClick={click('fieldset-tab-b')}>Fieldset B</Tab></TabList>{panel('a')}{panel('b')}</Tabs>
    </fieldset><button type="submit" id="native-submit">Submit native form</button><input name="ordinary" defaultValue="saved" aria-label="ordinary form input" />
  </form>;
}

function Cancellation() {
  return <><Basic id="held" held /><Tabs defaultValue="one" onChange={change('click-prevent')}><TabList aria-label="Click prevent" id="click-prevent-list"><Tab value="one" id="click-prevent-one">First</Tab><Tab value="two" id="click-prevent-two" onClick={(e) => { e.preventDefault(); log('prevent-click'); }}>Blocked click</Tab><Tab value="three" id="click-prevent-three">Ordinary</Tab></TabList>{defaults.slice(0,3).map((v) => panel(v))}</Tabs>
    <Tabs defaultValue="one" onChange={change('focus-prevent')}><TabList aria-label="Focus prevent" selectionFollowsFocus id="focus-prevent-list"><Tab value="one" id="focus-prevent-one">First</Tab><Tab value="two" id="focus-prevent-two" onFocus={(e) => { e.preventDefault(); log('prevent-focus'); }}>Blocked focus</Tab><Tab value="three" id="focus-prevent-three">Ordinary</Tab></TabList>{defaults.slice(0,3).map((v) => panel(v))}</Tabs>
  </>;
}

function Scroll() {
  const labels = direction === 'rtl' ? ['رحلات دولية', 'فنادق وإقامة', 'وجهات مفضلة', 'قطارات سريعة', 'رحلات قادمة', 'خيارات إضافية'] : ['International destination flights', 'Hotels and accommodation', 'Favorite destinations', 'High speed trains', 'Upcoming journeys', 'Additional settings'];
  return <><h2>Constrained local scroll</h2><div id="outer-scroll" style={{ width: '100%', height: 300, overflow: 'auto', border: '1px solid gray' }}><div style={{ height: 60 }} /><Tabs defaultValue={0} onChange={change('scroll')} id="scroll-root" style={{ width: Math.min(width, 320), maxWidth: '100%' }}><TabList id="scroll-list" aria-label="Scrollable destinations" scrollable>{labels.map((label, i) => <Tab key={i} value={i} id={`scroll-${i}`} icon={icon} iconPosition="start">{label}</Tab>)}</TabList>{labels.map((_, i) => panel(i))}</Tabs><div style={{ height: 500 }} /></div><input id="scroll-after" aria-label="after scroll" /></>;
}

function Motion() {
  return <><input id="motion-before" aria-label="before motion" /><Tabs defaultValue="a" onChange={change('motion')} id="motion-root"><TabList id="motion-list" aria-label="Motion choices"><Tab id="motion-a" value="a">Flights</Tab><Tab id="motion-b" value="b">Longer hotel stays</Tab><Tab id="motion-c" value="c">Rail</Tab></TabList>{['a','b','c'].map((v) => panel(v))}</Tabs><input id="motion-after" aria-label="after motion" /></>;
}

function Nested() {
  const [open, setOpen] = useState(false);
  return <><Basic id="outer" /><button id="open-dialog" type="button" onClick={() => setOpen(true)}>Open Tab integration dialog</button><Dialog open={open} onClose={() => setOpen(false)} role="dialog"><DialogTitle>Tab integration</DialogTitle><DialogContent><Popover aria-label="Nested tab choices" trigger={<button id="open-popover" type="button">Nested choices</button>}><div id="nested-constraint" style={{ width: 280, maxWidth: '100%', overflow: 'hidden' }}><Basic id="nested" /></div></Popover><button id="close-dialog" type="button" onClick={() => setOpen(false)}>Close dialog</button></DialogContent></Dialog></>;
}


function Relations() {
  const mode = params.get('relation') ?? 'generated';
  return <section id="relation-root"><h2>Relations: {mode}</h2><Tabs defaultValue="a"><TabList aria-label="Relationship choices"><Tab value="a" {...(['tab', 'both'].includes(mode) ? { id: 'consumer-tab-a' } : {})}>Choice A</Tab><Tab value="b" {...(['tab', 'both'].includes(mode) ? { id: 'consumer-tab-b' } : {})}>Choice B</Tab></TabList><TabPanel value="a" keepMounted {...(['panel', 'both'].includes(mode) ? { id: 'consumer-panel-a' } : {})}>Content A</TabPanel><TabPanel value="b" keepMounted {...(['panel', 'both'].includes(mode) ? { id: 'consumer-panel-b' } : {})}>Content B</TabPanel></Tabs></section>;
}


function Interop() {
  return <form id="interop-form" onSubmit={(e)=>{e.preventDefault();log('submit');}}><h2>Native hidden and inherited disabled controls</h2><p>Both hidden attributes are supplied directly by this consumer. No per-control display overrides.</p><div><button type="button" hidden id="interop-hidden-native">Hidden bare button</button><Tabs defaultValue="visible"><TabList aria-label="Native visibility comparison"><Tab value="hidden" hidden id="interop-hidden-tab" onClick={click('interop-hidden-tab')}>Hidden Tab</Tab><Tab value="visible" id="interop-visible-tab">Visible Tab</Tab></TabList>{panel('hidden')}{panel('visible')}</Tabs></div><fieldset id="interop-fieldset" disabled><legend>Disabled fieldset <button type="button" id="interop-legend" onClick={click('interop-legend')}>First-legend exception</button></legend><button type="button" id="interop-native-disabled" onClick={click('interop-native-disabled')}>Native inherited disabled</button><Tabs defaultValue="a"><TabList aria-label="Inherited disabled comparison"><Tab value="a" id="interop-inherited-a" onClick={click('interop-inherited-a')}>Inherited selected</Tab><Tab value="b" id="interop-inherited-b" style={{ '--consumer-marker': 'forwarded' }} onClick={click('interop-inherited-b')}>Inherited inactive</Tab><Tab value="c" id="interop-explicit-c" disabled>Explicit disabled</Tab></TabList>{panel('a')}{panel('b')}{panel('c')}</Tabs></fieldset><p>Enabled comparison outside disabled fieldset:</p><Tabs defaultValue="a"><TabList aria-label="Enabled comparison"><Tab value="a" id="interop-enabled-a">Enabled selected</Tab><Tab value="b" id="interop-enabled-b">Enabled inactive</Tab><Tab value="c" id="interop-disabled-c" disabled>Explicit disabled</Tab></TabList>{panel('a')}{panel('b')}{panel('c')}</Tabs><input id="interop-after" aria-label="after interoperability" /></form>;
}

const scenes = { interop: <Interop />, relations: <Relations />, basic: <Basic />, presentation: <Presentation />, natives: <Natives />, cancellation: <Cancellation />, scroll: <Scroll />, motion: <Motion />, nested: <Nested /> };
createRoot(document.getElementById('root')!).render(<ThemeProvider theme={theme} colorScheme={scheme} dir={direction} data-harness-version="tab-v3" style={{ minHeight: '100vh', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)', padding: 16, boxSizing: 'border-box', ...(big ? { '--md-sys-typescale-title-small-size': '28px', '--md-sys-typescale-title-small-line-height': '34px' } : {}) }}><main style={{ maxWidth: width, width: '100%' }}><h1>Independent Tab QA · {scene}</h1>{scenes[scene]}</main></ThemeProvider>);
