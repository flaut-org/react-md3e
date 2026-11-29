import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Slider, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
declare global { interface Window { qaFollowupLog: Array<Record<string, unknown>>; } }
window.qaFollowupLog = [];
const emit = (id: string, phase: string, event: Event, value?: unknown, index?: number) => {
  window.qaFollowupLog.push({ id, phase, type: event.type, value, index, time: performance.now(), trusted: event.isTrusted });
};
const names = (index: number) => index === 0 ? 'Minimum budget' : 'Maximum budget';
function App() {
  const suite = new URLSearchParams(location.search).get('suite') || 'reset';
  const formRef = useRef<HTMLFormElement>(null);
  const [instance, setInstance] = useState(0);
  useEffect(() => {
    const log = (event: Event) => {
      if (event.target instanceof HTMLInputElement) {
        emit(event.target.closest('[data-md3-slider]')?.id || event.target.id, 'native-event', event, event.target.value);
      }
    };
    document.addEventListener('input', log, true);
    document.addEventListener('change', log, true);
    return () => {
      document.removeEventListener('input', log, true);
      document.removeEventListener('change', log, true);
    };
  }, []);
  return <><style>{`
body{margin:0;font-family:Roboto,sans-serif}main{margin:0 auto;padding:24px;max-width:640px}h1{font-size:1.5rem;margin:0 0 16px}section{padding:24px 0;margin:8px 0;border-bottom:1px solid #aaa}button{padding:8px 12px;margin:4px}input.bare{display:block;width:340px;max-width:100%;margin:12px 0}#font-parent{padding:20px;border:1px solid #aaa}#font-slider-shell{padding:70px 0 20px}#font-sibling{padding:12px;border:1px solid #aaa}#font-native-label{display:block;margin-top:20px}#native-default-button{margin-top:16px}output{display:block}
`}</style><ThemeProvider colorScheme="light" data-harness-version="slider-followup-v1"><main>
    <h1>Slider {suite} controls</h1>
    {suite === 'reset' && <>
      <form id="reset-form" ref={formRef} onReset={(event) => emit('reset-form', 'reset-event', event.nativeEvent)} onSubmit={(event) => event.preventDefault()}>
        <section><Slider key={`scalar-${instance}`} id="reset-slider" label="Volume" name="slider-scalar" defaultValue={30} step={5} valueLabelDisplay="on" onChange={(e,v,i) => emit('reset-slider','change',e,v,i)} onChangeCommitted={(e,v) => emit('reset-slider','commit',e,v)}/></section>
        <section><Slider key={`range-${instance}`} id="reset-range" label="Budget" variant="range" name="slider-bounds" defaultValue={[20,80]} step={5} getAriaLabel={names} valueLabelDisplay="on" onChange={(e,v,i) => emit('reset-range','change',e,v,i)} onChangeCommitted={(e,v) => emit('reset-range','commit',e,v)}/></section>
        <section><label htmlFor="bare-scalar">Bare scalar default30</label><input className="bare" id="bare-scalar" type="range" name="bare-scalar" defaultValue={30} min={0} max={100} step={5}/><label htmlFor="bare-lower">Bare lower default20</label><input className="bare" id="bare-lower" type="range" name="bare-bounds" defaultValue={20} min={0} max={100} step={5}/><label htmlFor="bare-upper">Bare upper default80</label><input className="bare" id="bare-upper" type="range" name="bare-bounds" defaultValue={80} min={0} max={100} step={5}/></section>
        <button type="reset" id="native-reset-button">Native reset button</button>
      </form>
      <button type="button" id="call-form-reset" onClick={() => formRef.current?.reset()}>Call native form.reset()</button><button type="button" id="remount-sliders" onClick={() => setInstance(value => value + 1)}>Documented remount workaround</button>
    </>}
    {suite === 'font' && <div id="font-parent">
      <p id="font-inherited-text">Inherited ordinary text at normal and doubled font size.</p>
      <div id="font-slider-shell"><Slider id="font-slider" label="Volume" name="font-slider" defaultValue={50} step={5} valueLabelDisplay="on" marks={[{value:0,label:'Low'},{value:100,label:'High'}]} onChange={(e,v,i) => emit('font-slider','change',e,v,i)}/></div>
      <label id="font-native-label" htmlFor="font-native">Bare native range caption</label><input className="bare" id="font-native" type="range" defaultValue={50} step={5}/>
      <button id="native-default-button" type="button">Default UA button</button>
      <div id="font-sibling">Adjacent inherited text remains operable and readable.</div>
    </div>}
  </main></ThemeProvider></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
