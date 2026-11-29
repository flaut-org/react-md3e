import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Slider, ThemeProvider, Dialog } from '@flaut-travel/react-md3e';
import type { SliderProps } from '@flaut-travel/react-md3e';
import themes from './themes';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

declare global {
  interface Window { qaLog: Array<Record<string, unknown>>; qaRefs: () => unknown; }
}
window.qaLog = [];
const emit = (id: string, phase: string, event: Event, value: unknown, index?: number) => {
  window.qaLog.push({ id, phase, type: event.type, value, index, time: performance.now(), prevented: event.defaultPrevented });
};
const bind = (id: string) => ({
  onChange: (event: Event, value: number, index: number) => emit(id, 'change', event, value, index),
  onChangeCommitted: (event: Event, value: number) => emit(id, 'commit', event, value),
});
const rangeBind = (id: string) => ({
  onChange: (event: Event, value: [number, number], index: number) => emit(id, 'change', event, value, index),
  onChangeCommitted: (event: Event, value: [number, number]) => emit(id, 'commit', event, value),
});
const names = (index: number) => index === 0 ? 'Minimum budget' : 'Maximum budget';
const icon = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
const styles = `
body{margin:0;font:16px Roboto,sans-serif}button{font:inherit;padding:8px 12px;margin:4px}main{padding:24px;max-width:920px;margin:auto}h1{font-size:24px;margin:0 0 12px}h2{font-size:18px;margin:0 0 12px}.box{border:1px solid #aaa;padding:16px;margin:12px 0;max-width:520px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}.sample{padding:60px 4px 14px;border-bottom:1px solid #aaa}.verticals{display:flex;gap:80px;min-height:320px;align-items:start;padding:40px}.dark{padding:24px;background:#141218;color:#fff}.narrow{width:120px}.scroll{height:160px;overflow:auto;transform:translateZ(0)}.spacer{height:200px}output{white-space:pre-wrap;display:block;font-size:13px}fieldset{margin:12px 0;padding:16px}input[type=range]{max-width:240px}#motion-shell{padding:80px 20px 20px;width:400px;max-width:calc(100vw - 100px)}#motion-after{margin:16px}#stress-shell{width:min(100%,520px)}[data-md3-theme]{min-height:100vh}dialog [data-md3-theme]{min-height:auto}
`;
function App() {
  const suite = new URLSearchParams(location.search).get('suite') || 'basic';
  const [controlled, setControlled] = useState(30);
  const [controlledRange, setControlledRange] = useState<[number, number]>([25, 75]);
  const [fieldsetDisabled, setFieldsetDisabled] = useState(true);
  const [open, setOpen] = useState(false);
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [motion, setMotion] = useState<'expressive' | 'standard'>('expressive');
  const [formValues, setFormValues] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  window.qaRefs = () => ({ root: rootRef.current?.tagName, input: inputRef.current?.tagName, type: inputRef.current?.type, name: inputRef.current?.getAttribute('aria-label') });
  const common: Pick<SliderProps, 'valueLabelDisplay'> = { valueLabelDisplay: 'auto' };
  return <><style>{styles}</style><ThemeProvider theme={themes[motion]} colorScheme={scheme} data-harness-version="slider-v3">
    <main><h1>Slider independent QA: {suite}</h1><div id="fixture-controls"><button id="light" onClick={() => setScheme('light')}>Light</button><button id="dark" onClick={() => setScheme('dark')}>Dark</button><button id="standard-motion" onClick={() => setMotion('standard')}>Standard motion</button></div>
    {suite === 'basic' && <>
      <input id="bare-visible" type="range" aria-label="Bare visible range" defaultValue={30}/><button id="before">Before sliders</button>
      <section className="box"><Slider id="scalar" label="Volume" defaultValue={30} step={5} shiftStep={20} {...common} {...bind('scalar')} ref={rootRef} inputRef={inputRef} getAriaValueText={(value) => `${value} percent`}/></section>
      <button id="after-scalar">After scalar</button>
      <section className="box"><Slider id="default" label="Default standard" {...bind('default')}/><Slider id="centered" label="Balance" variant="centered" min={-100} max={100} {...bind('centered')}/><Slider id="default-range" label="Default interval" variant="range" getAriaLabel={names}/></section>
      <section className="box"><Slider id="range" label="Budget" variant="range" defaultValue={[20,80]} step={5} minStepsBetweenValues={2} getAriaLabel={names} {...rangeBind('range')} {...common}/></section><button id="after-range">After range</button>
      <section className="box"><Slider id="equal-range" label="Equal interval" variant="range" defaultValue={[50,50]} getAriaLabel={names} {...rangeBind('equal-range')}/></section>
      <section className="box"><Slider id="decimal" label="Decimal" min={-0.3} max={0.7} step={0.1} shiftStep={0.2} defaultValue={0} marks {...bind('decimal')} {...common} locale="de-DE" format={{minimumFractionDigits:1}}/></section>
      <section className="box"><Slider id="controlled" label="Controlled" value={controlled} onChange={(e,v,i) => {emit('controlled','change',e,v,i);setControlled(v);}} onChangeCommitted={(e,v) => emit('controlled','commit',e,v)} {...common}/><output id="controlled-value">{controlled}</output><button id="set-controlled" onClick={() => setControlled(65)}>Set 65</button></section>
      <section className="box"><Slider id="controlled-range" label="Controlled interval" variant="range" value={controlledRange} onChange={(e,v,i) => {emit('controlled-range','change',e,v,i);setControlledRange(v);}} getAriaLabel={names}/></section>
      <section className="box"><Slider id="fixed" label="Fixed consumer value" value={30} {...bind('fixed')}/><Slider id="veto" label="Veto" defaultValue={30} onChange={(e,v,i) => {emit('veto','change',e,v,i);return false;}} onChangeCommitted={(e,v) => emit('veto','commit',e,v)}/><Slider id="prevent" label="Prevented" defaultValue={30} onChange={(e,v,i) => {emit('prevent','change',e,v,i);e.preventDefault();}} onChangeCommitted={(e,v) => emit('prevent','commit',e,v)}/></section>
      <section className="box"><Slider id="disabled" label="Disabled" disabled defaultValue={60} {...bind('disabled')}/><Slider id="hidden-slider" label="Hidden slider" hidden defaultValue={20} {...bind('hidden-slider')}/><div hidden id="hidden-native"><input aria-label="Hidden native" type="range" defaultValue={20}/></div></section>
      <section className="box" dir="rtl"><Slider id="rtl" label="RTL volume" defaultValue={25} step={5} {...common} {...bind('rtl')}/></section>
      <section className="verticals"><Slider id="vertical" label="Vertical" orientation="vertical" defaultValue={30} step={5} {...bind('vertical')} {...common}/><Slider id="vertical-rtl" label="Vertical RTL" dir="rtl" orientation="vertical" defaultValue={30} {...bind('vertical-rtl')} {...common}/></section>
      <div id="external-name">Externally named slider</div><Slider id="labelledby" aria-labelledby="external-name" defaultValue={10}/>
    </>}
    {suite === 'forms' && <>
      <button id="toggle-fieldset" onClick={() => setFieldsetDisabled(v => !v)}>Toggle fieldset</button>
      <form id="main-form" onSubmit={(event) => {event.preventDefault();setFormValues(JSON.stringify([...new FormData(event.currentTarget)]));}} onReset={() => setControlled(30)}>
        <fieldset id="fieldset" disabled={fieldsetDisabled}><legend>Disabled fieldset <Slider id="legend-slider" label="Legend slider" name="legend-slider" defaultValue={30} {...bind('legend-slider')}/><input id="legend-native" aria-label="Legend native" name="legend-native" type="range" defaultValue={30}/></legend>
          <button id="fieldset-before" type="button">Fieldset before</button><Slider id="fieldset-slider" label="Fieldset slider" name="fieldset-slider" defaultValue={30} {...bind('fieldset-slider')} {...common}/><input id="fieldset-native" aria-label="Fieldset native" name="fieldset-native" type="range" defaultValue={30}/><Slider id="fieldset-range" label="Fieldset range" name="fieldset-range" variant="range" defaultValue={[20,80]} getAriaLabel={names} {...rangeBind('fieldset-range')}/><button id="fieldset-after" type="button">Fieldset after</button>
        </fieldset>
        <Slider id="form-scalar" label="Form scalar" name="scalar" defaultValue={40} {...bind('form-scalar')}/><Slider id="form-range" label="Form interval" name="interval" variant="range" defaultValue={[20,80]} getAriaLabel={names}/><Slider id="form-disabled" label="Form disabled" name="disabled" disabled defaultValue={60}/><Slider id="form-controlled" label="Form controlled" name="controlled" value={controlled} onChange={(_e,v) => setControlled(v)}/><button type="submit" id="submit">Submit</button><button type="reset" id="reset">Reset</button>
      </form><Slider id="external" label="External owner" name="external" form="main-form" defaultValue={55}/><output id="form-values">{formValues}</output><button id="after-form">After form</button>
    </>}
    {suite === 'visuals' && <><div className="grid">{(['extraSmall','small','medium','large','extraLarge'] as const).map(size => <div className="sample" key={size}><Slider id={`size-${size}`} label={size} size={size} defaultValue={50} valueLabelDisplay="on"/></div>)}</div>
      <div className="sample"><Slider id="marks" label="Custom marks" step={10} defaultValue={40} marks={[{value:0,label:'Low'},{value:33,label:'Third'},{value:33,label:'Third deduplicated'},{value:100,label:'High'}]}/></div>
      <div className="sample"><Slider id="persistent-range" label="Persistent interval" variant="range" defaultValue={[40,50]} getAriaLabel={names} valueLabelDisplay="on"/></div>
      <div className="sample"><Slider id="icon-low" label="Icon low" size="medium" icon={icon} defaultValue={2}/><Slider id="icon-high" label="Icon high" size="extraLarge" icon={icon} defaultValue={80}/></div>
      <div className="sample"><Slider id="center-negative" label="Centered −" variant="centered" min={-100} max={100} defaultValue={-40}/><Slider id="center-positive" label="Centered +" variant="centered" min={-100} max={100} defaultValue={40}/></div>
      <Slider id="visual-disabled" label="Disabled" defaultValue={60} disabled/>
    </>}
    {suite === 'motion' && <><button id="motion-before">Before motion</button><div id="motion-shell"><Slider id="motion-slider" label="Motion volume" defaultValue={40} valueLabelDisplay="auto" {...bind('motion-slider')}/></div><button id="motion-after">After motion</button><div id="motion-range-shell" style={{padding:'80px 20px 20px',width:400,maxWidth:'calc(100vw - 100px)'}}><Slider id="motion-range" label="Motion interval" variant="range" defaultValue={[20,80]} getAriaLabel={names} valueLabelDisplay="auto" {...rangeBind('motion-range')}/></div></>}
    {suite === 'stress' && <><div id="stress-shell"><div className="box narrow"><Slider id="narrow" label="A deliberately long descriptive control label" size="extraLarge" defaultValue={50} valueLabelDisplay="on"/></div><div className="box"><Slider id="long" label="Long value" defaultValue={100} valueLabelDisplay="on" valueLabelFormat={(v) => `${v} kilograms of sample material`}/></div><div className="box"><Slider id="long-marks" label="Long stop text" defaultValue={50} marks={[{value:0,label:'Minimum recommended intensity'},{value:50,label:'Average recommended intensity'},{value:100,label:'Maximum recommended intensity'}]}/></div><div className="scroll"><div className="spacer"/><Slider id="scroll-slider" label="Scrollable transformed parent" defaultValue={30} {...common} {...bind('scroll-slider')}/><div className="spacer"/></div><div className="box" style={{overflow:'hidden',height:90}}><Slider id="clipped" label="Clipping parent control" defaultValue={40} {...common}/></div></div><button id="open-dialog" onClick={() => setOpen(true)}>Open slider settings</button><Dialog open={open} onClose={() => setOpen(false)} aria-label="Slider settings"><Slider id="dialog-slider" label="Dialog volume" defaultValue={30} {...common} {...bind('dialog-slider')}/><button id="dialog-close" onClick={() => setOpen(false)}>Close settings</button></Dialog></>}
    </main></ThemeProvider></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
