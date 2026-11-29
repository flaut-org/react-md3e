import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ButtonSegment, SegmentedButton } from '@flaut-travel/react-md3e/segmented-button';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e/dialog';
import { Popover } from '@flaut-travel/react-md3e/popover';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import './harness.css';
import standardTheme from './standard-theme.json';
import forestTheme from './forest-theme.json';

window.auditEvents = [];
const log = (kind, details = {}) => window.auditEvents.push({kind, at: performance.now(), ...details});
function Icon() { return <svg viewBox="0 0 18 18"><path d="M3 4h12v10H3zM5 2v4M13 2v4" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>; }
function Choice({ id, icon = false, ...props }) {
  return <SegmentedButton id={id} aria-label={id} defaultValue="a" onChange={(event, value) => log('change',{group:id,value,defaultPrevented:event.defaultPrevented})} {...props}>
    <ButtonSegment id={`${id}-a`} value="a" icon={icon ? <Icon/> : undefined}>Day</ButtonSegment>
    <ButtonSegment id={`${id}-b`} value="b" icon={icon ? <Icon/> : undefined}>Week</ButtonSegment>
    <ButtonSegment id={`${id}-c`} value="c" disabled>Month</ButtonSegment>
  </SegmentedButton>;
}
function App() {
  const [controlled,setControlled] = useState('a');
  const [dialog,setDialog] = useState(false);
  const [cancelReset,setCancelReset] = useState(false);
  const segmentRef = useRef(null);
  return <ThemeProvider colorScheme="light" data-harness-version="button-segment-v1">
    <main>
      <h1>ButtonSegment independent audit</h1>
      <section id="keyboard-pane"><h2>Keyboard and target</h2>
        <input id="before" aria-label="Before selector" />
        <Choice id="basic"/>
        <input id="after" aria-label="After selector" />
        <button id="native-tab" type="button">Native tab control</button>
      </section>
      <section id="visual-pane"><h2>Content forms</h2>
        <Choice id="icons" icon/>
        <SegmentedButton id="icononly" aria-label="Alignment" defaultValue="left">
          <ButtonSegment id="icononly-a" value="left" aria-label="Align left" icon={<Icon/>}/>
          <ButtonSegment id="icononly-b" value="right" aria-label="Align right" icon={<Icon/>}/>
        </SegmentedButton>
        <SegmentedButton id="native" aria-label="Native attributes" defaultValue="a">
          <ButtonSegment id="native-a" value="a" title="Native title" data-native="forwarded" ref={segmentRef} onClick={() => log('nativeClick')}>Native</ButtonSegment>
          <ButtonSegment id="native-b" value="b" hidden onClick={() => log('hiddenClick')}>Hidden</ButtonSegment>
          <ButtonSegment id="native-c" value="c" disabled onClick={() => log('disabledClick')}>Disabled</ButtonSegment>
        </SegmentedButton>
        <button hidden id="bare-hidden" onClick={() => log('bareHiddenClick')}>Bare hidden</button>
        <button disabled id="bare-disabled" onClick={() => log('bareDisabledClick')}>Bare disabled</button>
        <button id="ref-control" type="button" onClick={() => {log('ref',{tag:segmentRef.current?.tagName,id:segmentRef.current?.id});segmentRef.current?.focus();}}>Focus forwarded ref</button>
      </section>
      <section id="state-pane"><h2>Selection ownership</h2>
        <SegmentedButton id="veto" aria-label="Veto" defaultValue="a" onChange={(_e,v)=>log('vetoChange',{value:v})}>
          <ButtonSegment id="veto-a" value="a">Allowed</ButtonSegment>
          <ButtonSegment id="veto-b" value="b" onClick={e=>{log('vetoClick');e.preventDefault();}}>Cancelled</ButtonSegment>
        </SegmentedButton>
        <Choice id="readonly" readOnly/>
        <Choice id="controlled-fixed" value="a"/>
        <Choice id="controlled-updating" value={controlled} onChange={(_e,v)=>{log('controlledChange',{value:v});setControlled(v);}}/>
        <Choice id="multi" selectionMode="multiple" defaultValue={['a']}/>
        <SegmentedButton id="no-ripple-child" aria-label="No ripple child" defaultValue="a"><ButtonSegment id="nr-a" value="a" disableRipple>Disabled ripple</ButtonSegment><ButtonSegment id="nr-b" value="b">Enabled ripple</ButtonSegment></SegmentedButton>
      </section>
      <section id="forms-pane"><h2>Native forms and fieldsets</h2>
        <form id="audit-form" onSubmit={e=>{e.preventDefault();log('submit',{entries:[...new FormData(e.currentTarget)]});}} onReset={e=>{log('resetReact',{cancelReset,defaultPrevented:e.defaultPrevented});if(cancelReset){e.preventDefault();}}}>
          <Choice id="form-choice" name="choice"/>
          <label>Native radio A<input id="bare-a" type="radio" name="bare" value="a" defaultChecked/></label>
          <label>Native radio B<input id="bare-b" type="radio" name="bare" value="b"/></label>
          <button id="submit" type="submit">Submit form</button><button id="reset" type="reset">Reset form</button>
        </form>
        <label>Cancel reset<input id="cancel-reset" type="checkbox" checked={cancelReset} onChange={e=>setCancelReset(e.target.checked)}/></label>
        <Choice id="external" name="external" form="audit-form"/>
        <fieldset id="disabled-fieldset" disabled>
          <legend>Disabled fieldset first legend <SegmentedButton id="legend-choice" aria-label="Legend choice" defaultValue="a"><ButtonSegment id="legend-a" value="a">Legend A</ButtonSegment><ButtonSegment id="legend-b" value="b">Legend B</ButtonSegment></SegmentedButton><button id="bare-legend" type="button" onClick={()=>log('legendBareClick')}>Native legend</button></legend>
          <Choice id="fieldset-choice"/>
          <button id="bare-fieldset" type="button" onClick={()=>log('fieldsetBareClick')}>Native fieldset</button>
        </fieldset>
      </section>
      <section id="stress-pane"><h2>Constrained, localized, enlarged</h2>
        <div id="scroll-parent" className="narrow" dir="rtl"><SegmentedButton id="long" aria-label="Localized choice" defaultValue="a" fullWidth>
          <ButtonSegment id="long-a" value="a">Коротка подорож</ButtonSegment><ButtonSegment id="long-b" value="b">Далека міжнародна подорож</ButtonSegment><ButtonSegment id="long-c" value="c">Відпустка</ButtonSegment>
        </SegmentedButton></div>
        <div id="enlarged" className="enlarged"><Choice id="large"/></div>
        <div id="rtl-pane" dir="rtl"><Choice id="rtl" icon/></div>
        <div id="hidden-parent" hidden><Choice id="hidden-child"/></div>
        <div style={{transform:'translateZ(0)',overflow:'auto',width:300}}><Choice id="transformed"/></div>
      </section>
      <section id="themes-pane"><h2>Themes and motion</h2>
        <ThemeProvider colorScheme="dark" className="themebox"><Choice id="dark" icon/></ThemeProvider>
        <ThemeProvider theme={forestTheme} colorScheme="light" className="themebox"><Choice id="forest"/></ThemeProvider>
        <ThemeProvider theme={standardTheme} colorScheme="light" className="themebox"><Choice id="standard"/></ThemeProvider>
        <button id="forced-auto" style={{color:'#f00',background:'#0f0'}}>Forced colors native auto</button>
        <button id="forced-none" style={{color:'#f00',background:'#0f0',forcedColorAdjust:'none'}}>Forced colors native none</button>
      </section>
      <section id="integration-pane"><h2>Nested composition</h2><button id="open-dialog" onClick={()=>setDialog(true)}>Open nested selector</button>
        <Dialog open={dialog} onClose={()=>setDialog(false)} aria-labelledby="nested-title"><DialogTitle id="nested-title">Nested selector</DialogTitle><DialogContent>
          <Popover aria-label="Nested choice panel" trigger={<button id="open-popover">Open choices</button>}><Choice id="nested" icon/></Popover>
          <button id="close-dialog" onClick={()=>setDialog(false)}>Close dialog</button>
        </DialogContent></Dialog>
      </section>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
