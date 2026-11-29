import React from 'react';
import{createRoot}from'react-dom/client';
import{RangeCalendar,ThemeProvider}from'@flaut-travel/react-md3e';
import'@fontsource/roboto/400.css';
import'@fontsource/roboto/500.css';
const config=JSON.parse(new URLSearchParams(location.search).get('config')||'{}');
const events:unknown[]=[];
(window as any).closure={version:'range-native-closure-v1',config,events};
document.body.style.margin='16px';
function log(type:string,data:unknown){events.push({type,data,time:performance.now()});}
function App(){return<ThemeProvider colorScheme="light"><main data-closure-version="range-native-closure-v1">
<h1 style={{fontSize:20}}>RangeCalendar native contract control</h1>
<button id="before-range">Before library range</button>
<RangeCalendar id="closure-range" aria-label="Closure range" hidden={Boolean(config.rootHidden)}
 calendars={1} today="2024-02-29" referenceDate="2024-02-14" valueFormat="iso"
 displayWeekNumber={Boolean(config.weekNumbers)}
 slotProps={{day:state=>({hidden:Boolean(config.hideDay&&state.day.toString()==='2024-02-14'),onClick:()=>log('slotClick',state.day.toString())})}}
 onChange={(value,state,view)=>log('change',{value,state,view})}/>
<button id="after-range">After library range</button>
<h2 style={{fontSize:18}}>Equivalent native hidden controls</h2>
<button id="before-bare">Before native root</button>
<div id="bare-root" role="group" aria-label="Bare range root" hidden={Boolean(config.rootHidden)}><button id="bare-root-day" type="button" onClick={()=>log('bareRootClick','2024-02-14')}>February14</button></div>
<button id="after-bare">After native root</button>
<div><button id="bare-slot-day" type="button" hidden={Boolean(config.hideDay)} onClick={()=>log('bareDayClick','2024-02-14')}>Bare February14</button></div>
</main></ThemeProvider>;}
createRoot(document.getElementById('root')!).render(<App/>);
