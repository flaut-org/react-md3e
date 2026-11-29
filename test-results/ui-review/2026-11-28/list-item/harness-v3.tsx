import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { List, ListItem, ThemeProvider, IconButton, Checkbox, Switch, Dialog, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';

const params = new URLSearchParams(location.search);
const which = params.get('case') || 'static';
const width = Number(params.get('width') || 400);
const scheme = params.get('scheme') || 'light';
const brand = params.get('brand') || 'material';
const motion = params.get('motion') || 'expressive';
const theme = { ...themes[brand], ...motionSchemes[motion], cssVariables: { ...themes[brand].cssVariables, ...motionSchemes[motion].cssVariables } };
window.events = [];
window.refs = {};
const log = (type, detail = {}) => window.events.push({ type, ...detail, time: performance.now() });
const icon = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" /></svg>;
document.documentElement.style.fontSize = params.has('font200') ? '32px' : '16px';
document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';
document.addEventListener('focusin', (e) => log('focus', { target: e.target.id || e.target.getAttribute('aria-label') || e.target.tagName }));
const ref = (key) => (node) => { window.refs[key] = node ? { tag: node.tagName, id: node.id } : null; };

function Static() {
  return <>
    <List id="static-list" disablePadding variant={params.get('variant') || 'segmented'}>
      <ListItem id="one" primary="One line" leading={icon} trailing="10" ref={ref('one')} title="Native li title" data-consumer="yes" />
      <ListItem id="two" primary="Two lines" secondary="Supporting text" leading="AB" leadingKind="avatar" divider />
      <ListItem id="three" primary="Three lines" secondary="Supporting text" overline="Overline" leading={<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect width='56' height='56' fill='%23446899'/%3E%3C/svg%3E" alt="" />} leadingKind="image" lines={3} />
      <ListItem id="video" primary="Video row" leading={<span style={{ display:'block', width:'100%', height:'100%', background:'#446899' }} />} leadingKind="video" />
      <ListItem id="long" primary="A very long primary label with Donaudampfschifffahrtsgesellschaftskapitän and useful distinguishing text" secondary="Long supporting text must remain readable when there is little space. Exampleexampleexampleexampleexampleexampleexampleexample" overline="RECENTLY SAVED" leading={icon} trailing="12:45" lines={3} />
      <ListItem id="hidden-static" primary="Hidden static ListItem" hidden />
      <li id="hidden-native" hidden>Hidden bare li</li>
    </List>
    <button id="after-static">After static list</button>
  </>;
}

function Actions() {
  const [removed, setRemoved] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [checked, setChecked] = useState(false);
  return <>
    <button id="before">Before actions</button>
    <form id="action-form" onSubmit={(e) => { e.preventDefault(); log('submit'); }}>
      <List id="actions" disablePadding>
        <ListItem id="multi" primary="Travel guide" secondary="Open, save, or keep offline" action={{ id:'primary', ref:ref('primary'), onClick:() => log('primary') }} leadingAction={<Checkbox id="offline" aria-label="Offline" checked={checked} onChange={(_event,next) => { setChecked(next); log('offline', { value:next }); }} />} trailingAction={<IconButton id="save" aria-label="Save" onClick={() => log('save')}>{icon}</IconButton>} />
        {!removed && <ListItem id="plain" primary="Open details" action={{ id:'details', onClick:() => log('details') }} />}
        <ListItem id="link-row" primary="Visit local target" aria-label="Row label" action={{ id:'link', href:'#destination', 'aria-label':'Visit local target action override', onClick:(e) => log('link', { button:e.button, ctrl:e.ctrlKey, meta:e.metaKey }), onAuxClick:(e) => log('link-aux', { button:e.button }) }} />
        <ListItem id="disabled-link-row" primary="Unavailable target" disabled action={{ id:'disabled-link', href:'#disabled', onClick:() => log('disabled-link'), onAuxClick:() => log('disabled-aux') }} />
        <ListItem id="disabled-slots" primary="Disabled row with controls" disabled action={{ id:'disabled-primary', onClick:() => log('disabled-primary') }} leadingAction={<Checkbox id="disabled-check" aria-label="Disabled checkbox area" onChange={() => log('disabled-check')} />} trailingAction={<IconButton id="disabled-save" aria-label="Disabled save area" onClick={() => log('disabled-save')}>{icon}</IconButton>} />
        <ListItem id="editing" primary="Editable supplementary field" action={{ id:'edit-primary', onClick:() => log('edit-primary') }} trailingAction={<input id="edit-input" aria-label="Edit note" style={{ width:80, minHeight:48 }} defaultValue="Note" />} />
        <ListItem id="dynamic" primary="Dynamic action" disabled={disabled} action={{ id:'dynamic-action', onClick:() => log('dynamic') }} />
        {!params.has('omitHidden') && <ListItem id="hidden-action-row" primary="Hidden action" hidden action={{ id:'hidden-action', onClick:() => log('hidden-action') }} />}
      </List>
      <button id="native-button" type="button" onClick={() => log('native-button')}>Native button control</button>
      <button id="after" type="button">After actions</button>
    </form>
    <button id="remove" onClick={() => setRemoved(!removed)}>Toggle details row</button>
    <button id="disable" onClick={() => setDisabled(!disabled)}>Toggle dynamic disabled</button>
    <div id="destination">Destination</div>
  </>;
}

function Selection() {
  const [value, setValue] = useState('a');
  const [multi, setMulti] = useState(['a']);
  return <>
    <button id="before">Before options</button>
    <List id="single" disablePadding aria-label="Single destination" selectionMode="single" value={value} disabled={params.has('disabled')} readOnly={params.has('readonly')} onValueChange={(v) => { log('single', { value:v }); if (!params.has('fixed')) { setValue(v); } }}>
      <ListItem id="select-a" value="a" primary="Amsterdam" secondary="Netherlands" leading={icon} />
      <ListItem id="select-b" value="b" primary="Berlin" aria-label="Berlin override" />
      <ListItem id="select-c" value="c" primary="Córdoba" disabled />
      <ListItem id="select-d" value="d" primary="Dublin" readOnly />
      <ListItem id="select-e" value="e" primary={<strong>Évora</strong>} textValue="Évora" />
      <ListItem id="hidden-option-row" value="hidden" primary="Hidden option" hidden />
    </List>
    <button id="after">After options</button>
    <List id="multiple" selectionMode="multiple" aria-label="Multiple destinations" value={multi} onValueChange={(v) => { log('multiple', { value:v }); setMulti(v); }}>
      <ListItem id="multi-a" value="a" primary="Alpha" />
      <ListItem id="multi-b" value="b" primary="Beta" />
    </List>
    <output id="single-value">{value}</output>
  </>;
}

function Disclosure() {
  const [open, setOpen] = useState(false);
  const [dialog, setDialog] = useState(false);
  const motionOnly = which === 'motion';
  const content = motionOnly ? <div id="payload" style={{ height:180, boxSizing:'border-box', background:'var(--md-sys-color-surface-container)' }}><input id="payload-input" aria-label="Panel note" defaultValue="Persistent note" /></div> : <>
    <label>Trip note <input id="panel-input" defaultValue="Initial note" /></label>
    <List id="nested" disablePadding>
      <ListItem id="nested-row" primary="Nested details" action={{ id:'nested-action', onClick:() => log('nested') }} />
      <ListItem id="nested-expand" primary="Nested expansion" expansion={{ content:<button id="nested-content">Nested content action</button>, keepMounted:true }} />
    </List>
    <Popover trigger={<button id="popover-trigger">Open row popover</button>} aria-label="Row tools"><button id="popover-action" onClick={() => log('popover')}>Popover action</button></Popover>
  </>;
  return <>
    <button id="before">Before disclosure</button>
    <List id="expansions" disablePadding>
      <ListItem id="expand" primary="Expandable journey" secondary="Reveal additional controls" expansion={{ content, keepMounted:params.has('keep'), onOpenChange:(next) => log('expand', { open:next }) }} />
      <ListItem id="following" primary="Following row" action={{ id:'following-action', onClick:() => log('following') }} />
      {!motionOnly && <>
        <ListItem id="cancel" primary="Cancelled expansion" expansion={{ content:<button>Should remain hidden</button>, onOpenChange:(next) => { log('cancel', { open:next }); return false; } }} />
        <ListItem id="prevent" primary="Prevented expansion" expansion={{ content:<button>Should remain hidden</button>, onOpenChange:(next,event) => { log('prevent', { open:next }); event.preventDefault(); } }} />
        <ListItem id="controlled" primary="Controlled expansion" expansion={{ open:params.has('fixed') ? false : open, onOpenChange:(next) => { log('controlled', { open:next }); setOpen(next); }, content:<input id="controlled-input" aria-label="Controlled field" /> }} />
      </>}
    </List>
    <button id="after">After disclosure</button>
    {!motionOnly && <><button id="open-dialog" onClick={() => setDialog(true)}>Open ListItem dialog</button>
      <Dialog open={dialog} onClose={() => setDialog(false)} aria-label="ListItem integration dialog">
        <List id="dialog-list"><ListItem id="dialog-expansion" primary="Dialog expansion" expansion={{ content:<Popover trigger={<button id="dialog-popover-trigger">Dialog row tools</button>} aria-label="Dialog row tools"><button id="dialog-popover-action" onClick={() => log('dialog-popover')}>Perform dialog row tool</button></Popover> }} /></List>
        <button id="dialog-close" onClick={() => setDialog(false)}>Close dialog</button>
      </Dialog></>}
  </>;
}

function InputCase() { return <><button id="before">Before input list</button><List id="input-list" disablePadding><ListItem id="input-row" primary="Edit a note" action={{ id:'input-primary', onClick:() => log('input-primary') }} trailingAction={<input id="ordinary-input" aria-label="Ordinary note" defaultValue="Hello" style={{width:96,minHeight:48}} />} /><ListItem id="input-next" primary="Next action" action={{id:'input-next-action',onClick:() => log('input-next')}} /></List><button id="after">After input list</button><div><h2>Native keyboard control</h2><button id="native-before">Native before</button><button id="native-middle">Native middle</button><input id="native-input" aria-label="Native note" /><a id="native-link" href="#destination">Native link</a><button id="native-after">Native after</button></div></>; }
function App() {
  return <ThemeProvider theme={theme} colorScheme={scheme} dir={params.get('dir') || 'ltr'} data-harness-version="v3" style={{ minHeight:'100vh', padding:16, boxSizing:'border-box', color:'var(--md-sys-color-on-surface)', background:'var(--md-sys-color-surface-container-low)' }}>
    <main style={{ width, maxWidth:'100%', ...(params.has('clip') ? {maxHeight:260,overflow:'auto'} : {}) }} id="allocated-parent"><h1 style={{ fontSize:20 }}>ListItem {which}</h1>
      {which === 'input' ? <InputCase /> : which === 'static' ? <Static /> : which === 'actions' ? <Actions /> : which === 'selection' ? <Selection /> : <Disclosure />}
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
