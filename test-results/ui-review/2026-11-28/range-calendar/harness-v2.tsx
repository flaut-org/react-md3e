import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { RangeCalendar, CalendarDay, ThemeProvider, Surface, Dialog, DialogTitle, DialogContent, Popover, Button } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const config = JSON.parse(new URLSearchParams(location.search).get('config') || '{}');
const events: unknown[] = [];
(window as any).qa = { config, events, version:'range-v2', clear:()=>events.splice(0), setValue:null, setPosition:null };
const log = (type:string, payload:unknown) => events.push({type,payload,at:performance.now()});
document.body.style.margin='0';
document.body.style.fontFamily='Roboto, sans-serif';
function DecoratedDay(props:any) {
  return <CalendarDay {...props} data-slot-date={props.day.toString()} />;
}
function App() {
  const [value,setValue]=useState(config.value || [null,null]);
  const [position,setPosition]=useState(config.position || 'start');
  const [open,setOpen]=useState(false);
  const [pop,setPop]=useState(false);
  const [reduce,setReduce]=useState(Boolean(config.reduce));
  (window as any).qa.setReduce=setReduce;
  const rootRef=useRef<HTMLDivElement>(null);
  (window as any).qa.setValue=setValue;
  (window as any).qa.setPosition=setPosition;
  const predicate = config.predicate === 'all' ? ()=>true : config.predicate === 'endpoint' ? (day:any,p:string)=> p==='end' && [10,17,24].includes(day.day) : config.predicate === 'interior' ? (day:any)=>day.day===15 : config.predicate === 'weekend' ? (day:any)=>day.dayOfWeek>5 : undefined;
  const range = <RangeCalendar
    id="range" data-testid="range" data-harness-version="range-v2" ref={rootRef}
    aria-label="Travel interval" today={config.today || '2024-02-29'} referenceDate={config.reference || '2024-02-01'}
    valueFormat={config.format || 'iso'} calendars={config.calendars || 2}
    {...(config.mode==='held'||config.mode==='echo' ? {value,rangePosition:position} : {defaultValue:config.value || [null,null],defaultRangePosition:config.position || 'start'})}
    currentMonth={config.currentMonth} currentMonthCalendarPosition={config.monthPosition || 1}
    locale={config.locale || 'en-US'} localeText={config.longText ? {previousMonth:'Move to the previous calendar month for your journey',nextMonth:'Move to the next calendar month for your journey'}:undefined}
    availableRangePositions={config.available} minDate={config.min} maxDate={config.max}
    disablePast={config.disablePast} disableFuture={config.disableFuture} timezone={config.timezone}
    shouldDisableDate={predicate}
    shouldDisableMonth={config.disableMonth ? (d:any)=>d.month===config.disableMonth:undefined}
    shouldDisableYear={config.disableYear ? (d:any)=>d.year===config.disableYear:undefined}
    disabled={config.disabled} readOnly={config.readOnly} autoFocus={config.autoFocus}
    loading={config.loading} reduceAnimations={reduce} disableDragEditing={config.noDrag}
    disableAutoMonthSwitching={config.noAuto} displayWeekNumber={config.weekNumbers}
    weekStartsOn={config.weekStartsOn} fixedWeekNumber={config.fixedWeeks} showDaysOutsideCurrentMonth={config.outside}
    disableHighlightToday={config.noToday}
    slots={config.slot ? {day:DecoratedDay}:undefined}
    slotProps={config.slot || config.veto || config.forceEnable ? {day:(state:any)=>({
      ...(config.forceEnable ? {disabled:false}:{}),
      onClick:(e:any)=>{log('slotClick',state.day.toString());if(config.veto)e.preventDefault();},
    })}:undefined}
    onChange={(v,s,view)=>{const serial=v.map(d=>d?.toString()||null);log('change',{value:serial,state:s,view,types:v.map(d=>d===null?'null':typeof d)});if(config.mode==='echo')setValue(v);}}
    onRangePositionChange={p=>{log('position',p);if(config.mode==='echo')setPosition(p);}}
    onMonthChange={d=>log('month',d.toString())} onFocusedViewChange={(v,f)=>log('focus',{view:v,focused:f})}
    style={config.panelWidth ? {'--md-calendar-width':`${config.panelWidth}px`} as any:undefined}
  />;
  const content = <div id="scroll-parent" style={{width:config.parentWidth || '100%',maxWidth:'100%',height:config.scroll ? 470:undefined,overflow:config.scroll?'auto':'visible',transform:config.transformed?'translateZ(0)':undefined,border:config.border?'1px solid gray':undefined}}>
    <Surface id="surface" color="surfaceContainerHigh" style={{width:'fit-content',maxWidth:'100%'}}>{range}</Surface>
    <div id="after" style={{height:40}}>Following content remains available</div>
  </div>;
  return <ThemeProvider colorScheme={config.scheme || 'light'} dir={config.dir || 'ltr'} style={{minHeight:'100vh',padding:config.padding ?? 16,boxSizing:'border-box',fontSize:config.largeText?'200%':undefined}}>
    <main><h1 style={{fontSize:20,margin:'0 0 12px'}}>Independent RangeCalendar consumer</h1>
    <button id="before">Before calendar</button>
    {config.overlay ? <><Button id="open" onClick={()=>setOpen(true)}>Open calendar dialog</Button><Dialog open={open} maxWidth={false} role="dialog" onClose={(e,r)=>{log('dialogClose',r);setOpen(false);}}><DialogTitle>Choose travel interval</DialogTitle><DialogContent>{config.nested ? <Popover aria-label="Nested range calendar" trigger={<Button>Open nested calendar</Button>} open={pop} onOpenChange={o=>setPop(o)} onClose={(e,r)=>log('popoverClose',r)} collisionStrategy="shift">{content}</Popover>:content}</DialogContent></Dialog></>:content}
    <button id="after-button">After calendar</button><output id="events" style={{display:'none'}}>{JSON.stringify(events)}</output></main>
  </ThemeProvider>;
}
class Boundary extends React.Component<{children:React.ReactNode},{error:string|null}> {
  state={error:null};
  static getDerivedStateFromError(e:any){return{error:e.message};}
  render(){return this.state.error ? <pre id="fatal">{this.state.error}</pre>:this.props.children;}
}
createRoot(document.getElementById('root')!).render(<Boundary><App /></Boundary>);
