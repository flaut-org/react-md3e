import React, { useState, Component } from 'react';
import { createRoot } from 'react-dom/client';
import { Calendar, CalendarDay, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const version='calendar-motion-pref-v1';
(window as any).qaEvents=[];
function log(type:string, ...args:any[]){(window as any).qaEvents.push({type,args:args.map(x=>typeof x==='object'&&x?.toString?x.toString():x),time:performance.now()});}
class Boundary extends Component<any,any>{state={error:null};static getDerivedStateFromError(error:any){return {error:String(error)}};componentDidCatch(error:any){log('error',String(error))};render(){return this.state.error?<div role="alert" data-error={this.state.error}>{this.state.error}</div>:this.props.children;}}
function Decorated(props:any){return <CalendarDay {...props} data-slot-date={props.day.toString()}>{props.children}<span aria-hidden="true">{props.day.day===20?' ·':''}</span></CalendarDay>;}
function App(){
 const [cfg,setCfg]=useState<any>({}); const [serial,setSerial]=useState(0);const [dialog,setDialog]=useState(false);
 (window as any).updateCalendar=(patch:any)=>setCfg((current:any)=>({...current,...patch}));
 (window as any).mountCalendar=(next:any)=>{(window as any).qaEvents=[];setCfg(next);setSerial(x=>x+1)};
 const {mode='normal',parentWidth,parentHeight,parentOverflow,fontScale=1,scheme='light',brand=false,dir='ltr',predicate,slotVeto=false,slotDisabledFalse=false,decorate=false,inputKind,overlay,...rest}=cfg;
 let p:any={defaultValue:'2026-11-18',today:'2026-11-20',referenceDate:'2026-11-18',valueFormat:'iso',...rest};
 if(mode==='hold'){p={...p,value:rest.value??'2026-11-18',currentMonth:rest.currentMonth??'2026-11-01',focusedDate:rest.focusedDate??'2026-11-18',view:rest.view??'day'};delete p.defaultValue;}
 if(inputKind&&typeof Temporal!=='undefined'){
  if(inputKind==='plainDate'){p.defaultValue=Temporal.PlainDate.from('2024-02-29')}
  if(inputKind==='plainDateTime'){p.defaultValue=Temporal.PlainDateTime.from('2024-02-29T23:50')}
  if(inputKind==='zoned'){p.defaultValue=Temporal.ZonedDateTime.from('2024-03-01T01:30+00:00[UTC]')}
  if(inputKind==='instant'){p.defaultValue=Temporal.Instant.from('2024-03-01T01:30Z')}
  if(inputKind==='nativeDate'){p.defaultValue=new Date('2024-02-29T12:00Z')}
 }
 if(predicate==='weekends')p.shouldDisableDate=(day:any)=>day.dayOfWeek>5;
 if(predicate==='all')p.shouldDisableDate=()=>true;
 if(predicate==='day19')p.shouldDisableDate=(day:any)=>day.day===19;
 if(predicate==='coarse'){p.shouldDisableMonth=(day:any)=>{log('monthPredicate',day);return day.month===2};p.shouldDisableYear=(day:any)=>{log('yearPredicate',day);return day.year===2025};}
 if(slotVeto||slotDisabledFalse)p.slotProps={day:(state:any)=>({disabled:slotDisabledFalse?false:undefined,onClick:(e:any)=>{log('slot',state.day);if(slotVeto)e.preventDefault()}})};
 if(decorate)p.slots={day:Decorated};
 if(p.dayOfWeekFormatter==='long')p.dayOfWeekFormatter=(day:any)=>new Intl.DateTimeFormat(p.locale??'en-US',{weekday:'long'}).format(day);
 if(brand)p.style={...p.style,'--md-sys-color-primary-light':'#006b54','--md-sys-color-primary-dark':'#5fdbb2'};
 const calendar=<Boundary key={serial}><Calendar id="audit-calendar" data-audit-root="true" aria-label="Audit calendar" {...p} ref={(node)=>{if(node)(window as any).calendarRef=node}} onChange={(v,s,w)=>log('change',v,s,w,typeof v,v?.constructor?.name)} onViewChange={v=>log('view',v)} onMonthChange={v=>log('month',v)} onYearChange={v=>log('year',v)} onFocusedDateChange={v=>log('focusDate',v)} onFocusedViewChange={(v,f)=>log('focusView',v,f)} /></Boundary>;
 return <ThemeProvider colorScheme={scheme} dir={dir} data-harness-version={version} style={{minHeight:'100vh',fontSize:`${fontScale*100}%`}}><main id="host"><h1>Calendar audit</h1><button id="before">Before calendar</button><button id="open-dialog" onClick={()=>setDialog(true)}>Open nested calendar</button><div id="parent" style={{width:parentWidth??'fit-content',height:parentHeight,overflow:parentOverflow??'visible',fontSize:`${fontScale}em`}}><form onSubmit={e=>{e.preventDefault();log('submit')}}>{overlay?null:calendar}</form></div><div id="after">Following sibling</div><button id="after-button">After calendar</button><Dialog open={dialog} onClose={()=>setDialog(false)}><DialogTitle>Calendar integration</DialogTitle><DialogContent><Popover trigger={<button>Open calendar popover</button>} aria-label="Nested dates" disablePadding>{overlay?calendar:<Calendar aria-label="Nested calendar" defaultValue="2026-11-18" today="2026-11-20" valueFormat="iso" onChange={(...v)=>log('nestedChange',...v)} />}</Popover></DialogContent></Dialog></main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
