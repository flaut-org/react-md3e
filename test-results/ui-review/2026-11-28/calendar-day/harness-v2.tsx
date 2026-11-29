import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Calendar, CalendarDay, RangeCalendar, ThemeProvider, Dialog, DialogTitle, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const direction = params.get('dir') || 'ltr';
const dark = params.get('scheme') === 'dark';
const locale = direction === 'rtl' ? 'ar-EG' : 'en-US';
const log = (kind, detail = {}) => {
  window.__qaEvents.push({ kind, ...detail });
};
window.__qaEvents = [];
window.__qaRef = null;

const css = document.createElement('style');
css.textContent = `
body { margin:0; font-family:Roboto, sans-serif; }
main { padding:16px; background:var(--md-sys-color-surface); color:var(--md-sys-color-on-surface); min-height:100vh; }
h1 { font-size:22px; margin:0 0 12px; } h2 { font-size:16px; margin:12px 0 8px; }
section { margin-bottom:16px; } .row { display:flex; gap:16px; flex-wrap:wrap; align-items:flex-start; }
.state-grid { display:grid; grid-template-columns:repeat(7,48px); gap:14px 0; width:max-content; }
.cell { width:48px; height:48px; } .named { width:48px; text-align:center; }
.label { font-size:10px; min-height:26px; display:block; }
button.native { margin:4px; padding:8px; font:inherit; }
.calendar-shell { width:360px; max-width:100%; }
.range-shell { width:333.5px; max-width:100%; }
.scroller { max-width:390px; max-height:120px; overflow:auto; transform:translateZ(0); padding:8px; border:1px solid currentColor; }
.large-text { --md-sys-typescale-body-large-size:32px; --md-sys-typescale-body-large-line-height:48px; }
`;
document.head.append(css);

function StandaloneDay({ id, n = 14, label, ...props }) {
  return <div className="named"><span className="label">{label || id}</span><div className="cell" id={`${id}-cell`}>
    <CalendarDay id={id} day={Temporal.PlainDate.from(`2024-02-${String(n).padStart(2,'0')}`)} selected={false} today={false} outsideCurrentMonth={false} disabled={false} aria-label={`${id}: February ${n}, 2024`} onClick={() => log('click', {id})} {...props} />
  </div></div>;
}

function DecoratedDay(props) {
  return <CalendarDay {...props} data-slot-date={props.day.toString()} data-slot-selected={props.selected} data-slot-today={props.today} />;
}

function App() {
  const [selected, setSelected] = useState(false);
  const [dialog, setDialog] = useState(false);

  return <ThemeProvider colorScheme={dark ? 'dark':'light'} dir={direction} data-harness-version="calendar-day-v2"><main>
    <h1>CalendarDay independent QA</h1>
    <section id="standalone"><h2>Public states in nominal 48px cells</h2><div className="state-grid">
      <StandaloneDay id="ordinary" ref={(node) => { window.__qaRef = node; }} className="caller-class" data-caller="forwarded" style={{'--caller-var':'sentinel'}} tabIndex={0} aria-describedby="native-description" />
      <StandaloneDay id="today" n={29} today aria-current="date" />
      <StandaloneDay id="selected" selected />
      <StandaloneDay id="selected-today" n={29} selected today aria-current="date" />
      <StandaloneDay id="outside" outsideCurrentMonth />
      <StandaloneDay id="disabled" disabled />
      <StandaloneDay id="disabled-selected" disabled selected />
      <StandaloneDay id="range-start" selected isHighlighting isStartOfHighlighting />
      <StandaloneDay id="range-interior" isHighlighting />
      <StandaloneDay id="range-end" selected isHighlighting isEndOfHighlighting />
      <StandaloneDay id="range-single" selected isHighlighting isStartOfHighlighting isEndOfHighlighting />
      <StandaloneDay id="preview" isPreviewing isStartOfPreviewing isEndOfPreviewing />
      <StandaloneDay id="custom-children"><span aria-hidden="true">★</span><span>14</span></StandaloneDay>
      <StandaloneDay id="controlled" selected={selected} />
    </div><p id="native-description">Native attributes and state ownership</p>
    <button id="toggle" className="native" onClick={() => setSelected((s) => !s)}>Toggle controlled flag</button></section>
    <section id="forms"><h2>Native form types</h2><form onSubmit={(e)=> {e.preventDefault(); log('submit',{submitter:e.nativeEvent.submitter?.id});}} onReset={()=>log('reset')}>
      <div className="row"><StandaloneDay id="default-type" /><StandaloneDay id="submit-type" type="submit" /><StandaloneDay id="reset-type" type="reset" /><button className="native" id="native-submit" type="submit">Native submit control</button><button className="native" id="native-reset" type="reset">Native reset control</button></div>
    </form></section>
    <div className="row">
      <section id="slot-section" className="calendar-shell"><h2>Decorated Calendar slot</h2><Calendar id="slot-calendar" valueFormat="iso" defaultValue="2024-02-14" currentMonth="2024-02-01" referenceDate="2024-02-14" today="2024-02-29" locale={locale} views={['day']} showDaysOutsideCurrentMonth fixedWeekNumber={6} shouldDisableDate={(day)=>day.day===16} slots={{day:DecoratedDay}} slotProps={{day:(state)=>({disabled:false,'data-prop-day':state.day.toString(),onClick:(event)=>{log('slot-click',{day:state.day.toString()});if(state.day.day===15){event.preventDefault();}}})}} onChange={(value,state,view)=>log('calendar-change',{value,state,view})} /></section>
      <section id="range-section" className="range-shell"><h2>Range slot / fractional parent</h2><RangeCalendar id="slot-range" valueFormat="iso" defaultValue={params.get('oneDay') === '1' ? ['2024-02-14','2024-02-14'] : ['2024-02-14','2024-02-17']} currentMonth="2024-02-01" today="2024-02-29" referenceDate="2024-02-14" locale={locale} calendars={1} defaultRangePosition="end" showDaysOutsideCurrentMonth slots={{day:DecoratedDay}} onChange={(value,state)=>log('range-change',{value,state})} /></section>
    </div>
    <section id="read-only" className="calendar-shell"><h2>Read-only slot</h2><Calendar id="readonly-calendar" valueFormat="iso" defaultValue="2024-02-14" currentMonth="2024-02-01" today="2024-02-29" locale="en-US" views={['day']} readOnly slots={{day:DecoratedDay}} onChange={(value)=>log('readonly-change',{value})} /></section>
    <section><h2>Transformed scroller / larger text</h2><div className="scroller"><div className="large-text"><StandaloneDay id="large-text" n={29} today /></div><p>Scroll content after day</p><p>More scroll content</p></div></section>
    <section><button className="native" id="open-dialog" onClick={()=>setDialog(true)}>Open nested integration</button></section>
    <Dialog open={dialog} onClose={()=>setDialog(false)}><DialogTitle>Day integration dialog</DialogTitle><Popover trigger={<button className="native" id="open-popover">Open day popover</button>} aria-label="Day integration popover"><StandaloneDay id="overlay-day" n={29} today /><button className="native" onClick={()=>setDialog(false)}>Close integration</button></Popover></Dialog>
  </main></ThemeProvider>;
}

if (typeof Temporal === 'undefined') {
  document.getElementById('root').innerHTML='<main data-harness-version="calendar-day-v2" data-runtime-unavailable="Temporal">Native Temporal unavailable</main>';
} else {
  createRoot(document.getElementById('root')).render(<App />);
}
