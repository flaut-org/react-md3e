import React from 'react';
import { createRoot } from 'react-dom/client';
import { Calendar, CalendarDay, ThemeProvider } from '@flaut-travel/react-md3e';
import type { CalendarDayProps, CalendarProps } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';

window.__nativeClosureEvents = [];
const record = (kind: string, value?: string) => window.__nativeClosureEvents.push({kind,value});

function BareDay({day,selected,today,outsideCurrentMonth,disabled,isHighlighting,isStartOfHighlighting,isEndOfHighlighting,isPreviewing,isStartOfPreviewing,isEndOfPreviewing,children,...props}: CalendarDayProps) {
  return <button {...props} type="button" disabled={disabled}>{children ?? day.day}</button>;
}

const common: Pick<CalendarProps, 'currentMonth' | 'today' | 'referenceDate' | 'defaultValue' | 'locale' | 'views'> = {currentMonth:'2024-02-01',today:'2024-02-29',referenceDate:'2024-02-14',defaultValue:'2024-02-14',locale:'en-US',views:['day']};

function App() {
  return <ThemeProvider colorScheme="light" data-harness-version="calendar-day-native-v2"><main style={{fontFamily:'Roboto, sans-serif',padding:16,color:'var(--md-sys-color-on-surface)',background:'var(--md-sys-color-surface)',minHeight:'100vh'}}>
    <h1>CalendarDay native hidden control</h1><p>February 20 has hidden=true in the first two calendars. No consumer display overrides.</p>
    <div style={{display:'flex',flexWrap:'wrap',gap:16}}>
      <section><h2>CalendarDay: hidden=true</h2><Calendar {...common} id="library-hidden" slots={{day:CalendarDay}} slotProps={{day:state=>({'data-native-id':`library-${state.day}`,hidden:state.day.day===20,onClick:()=>record('library-click',state.day.toString())})}} onChange={value=>record('library-change',value.toString())} /></section>
      <section><h2>Bare button: hidden=true</h2><Calendar {...common} id="bare-hidden" slots={{day:BareDay}} slotProps={{day:state=>({'data-native-id':`bare-${state.day}`,hidden:state.day.day===20,onClick:()=>record('bare-click',state.day.toString())})}} onChange={value=>record('bare-change',value.toString())} /></section>
      <section><h2>CalendarDay: hidden=false</h2><Calendar {...common} id="library-shown" slots={{day:CalendarDay}} slotProps={{day:state=>({'data-native-id':`shown-${state.day}`,hidden:false,onClick:()=>record('shown-click',state.day.toString())})}} onChange={value=>record('shown-change',value.toString())} /></section>
    </div>
    <button id="keyboard-origin" type="button">Keyboard origin</button><button id="native-external-hidden" type="button" hidden onClick={()=>record('native-external-hidden')}>External hidden native button</button><button id="native-external-shown" type="button" onClick={()=>record('native-external-shown')}>External native shown button</button>
  </main></ThemeProvider>;
}
const rootElement = document.getElementById('root'); if (!rootElement) { throw new Error('Missing diagnostic root'); } createRoot(rootElement).render(<App />);
