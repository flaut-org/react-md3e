import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { List, ListItem, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover, Avatar } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const query = new URLSearchParams(location.search);
const mode = query.get('mode') || 'single';
const scene = query.get('case') || 'selection';
const variant = query.get('variant') || 'segmented';
const frozen = query.has('frozen');
const uncontrolled = query.has('uncontrolled');
const localized = query.has('localized');
const fullItems = [
  {value:'alpha', label:localized?'العربية':'Alpha'}, {value:'bravo', label:localized?'الألمانية':'Bravo', disabled:true},
  {value:'cafe', label:localized?'الفرنسية':'Café'}, {value:'canada', label:localized?'الكندية':'Canada'},
  {value:'delta', label:localized?'الدنماركية':'Delta'}, {value:'cedar', label:localized?'الأوكرانية':'Cedar'},
];
if (query.has('large')) { document.documentElement.style.fontSize = '200%'; }
const css = document.createElement('style');
css.textContent = `*{box-sizing:border-box}body{margin:0;font-family:Roboto,sans-serif}main{padding:16px;min-height:100vh;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface)}h1{font-size:1.2rem}h2{font-size:1rem}button,input{font:inherit}.controls{display:flex;flex-wrap:wrap;gap:6px;margin-block:10px}.host{width:min(100%,600px);max-width:100%;border:1px dashed #888}.host.narrow{width:240px}.host.scroll{height:140px;overflow:auto}.host.hidden{overflow:hidden;transform:translateZ(0)}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px}.swatch{padding:12px;max-width:600px}.overlay{width:320px;max-width:100%}`;
document.head.append(css);
function App() {
  const [scheme,setScheme] = useState(query.get('theme') || 'light');
  const [direction,setDirection] = useState(query.has('rtl') ? 'rtl':'ltr');
  const [items,setItems] = useState(query.has('empty') ? [] : query.has('singleton') ? [fullItems[0]] : fullItems);
  const [value,setValue] = useState<any>(mode === 'multiple' ? ['alpha','cafe'] : query.has('none') ? null : query.has('disabledSelected') ? 'bravo' : 'cafe');
  const initialValue = useRef(value);
  const [log,setLog] = useState<any[]>([]);
  const [disabled,setDisabled] = useState(query.has('disabled'));
  const [readOnly,setReadOnly] = useState(query.has('readonly'));
  const [dialog,setDialog] = useState(false);
  const [nestedValue,setNestedValue] = useState('alpha');
  const [nativeClick,setNativeClick] = useState(0);
  const ref = useRef<HTMLUListElement>(null);
  const eventsRef = useRef<any[]>([]);
  const append = (event:any) => { eventsRef.current.push(event); setLog([...eventsRef.current]); };
  const change = (next:any) => { append({type:'value',next,at:performance.now()}); if (!frozen) {setValue(next);} };
  const rows = (data=items, prefix='') => data.map((item:any) => <ListItem key={item.value} id={`${prefix}row-${item.value}`} data-testid={`${prefix}row-${item.value}`} value={mode === 'static' ? undefined : item.value} primary={query.has('long') ? `${item.label} — A carefully planned journey through the countryside with comfortable connections and flexible arrival times` : item.label} secondary={query.has('long') ? 'Supporting details remain readable when the list is narrow or the text size is enlarged.' : undefined} leading={scene === 'theme' ? <Avatar>{item.label.slice(0,1)}</Avatar> : undefined} leadingKind={scene === 'theme' ? 'avatar' : undefined} disabled={mode === 'static' ? undefined : item.disabled || query.has('allDisabled')} />);
  const common:any = {id:'audit-list',ref,'aria-label':'Audit choices',variant,disablePadding:query.has('noPadding'),'data-extra':'forwarded',title:'Root title',className:'custom-root',style:{outlineOffset:'3px'},dir:direction,onClick:()=>setNativeClick(v=>v+1),hidden:query.has('hidden'),inert:query.has('inert')};
  const selectProps:any = mode === 'static' ? {} : {selectionMode:mode,disabled,readOnly,controlPosition:query.has('start')?'start':'end',selectionIndicator:mode === 'multiple'?'checkbox':query.has('checkmark')?'checkmark':'radio',onValueChange:change,...(uncontrolled ? {defaultValue:initialValue.current}:{value})};
  (window as any).audit = { events:eventsRef.current, value, nativeClick, refTag:ref.current?.tagName, refInstance:ref.current instanceof HTMLUListElement, version:'v3',scheme,direction,items:items.map(i=>i.value) };
  return <ThemeProvider colorScheme={scheme as any} dir={direction}><main data-harness-version="v3">
    <h1>List audit consumer</h1>
    <div className="controls">
      <button id="theme" onClick={()=>setScheme(scheme==='light'?'dark':'light')}>Toggle theme</button>
      <button id="direction" onClick={()=>setDirection(direction==='ltr'?'rtl':'ltr')}>Toggle direction</button>
      <button id="filter" onClick={()=>setItems(fullItems.filter(i=>i.value!=='cafe'))}>Filter selected</button>
      <button id="restore" onClick={()=>setItems(fullItems)}>Restore items</button>
      <button id="empty" onClick={()=>setItems([])}>Empty items</button>
      <button id="reorder" onClick={()=>setItems([...items].reverse())}>Reverse order</button>
      <button id="program" onClick={()=>setValue(mode==='multiple'?['delta']:'delta')}>Select Delta from code</button>
      <button id="disabled" onClick={()=>setDisabled(!disabled)}>Toggle disabled</button>
      <button id="readonly" onClick={()=>setReadOnly(!readOnly)}>Toggle readOnly</button>
      <button id="refcheck" onClick={()=>append({type:'ref',tag:ref.current?.tagName,instance:ref.current instanceof HTMLUListElement})}>Check ref</button>
      <button id="open-dialog" onClick={()=>setDialog(true)}>Open choices dialog</button>
    </div>
    <button id="before" tabIndex={0}>Before list</button>
    <div id="host" className={`host ${query.has('narrow')?'narrow':''} ${query.has('scroll')?'scroll':''} ${query.has('clip')?'hidden':''}`}>
      <List {...common} {...selectProps}>{rows()}</List>
    </div>
    <button id="after" tabIndex={0}>After list</button>
    <output id="value">{JSON.stringify(value)}</output>
    <output id="native-count">{nativeClick}</output>
    <pre id="events">{JSON.stringify(log,null,2)}</pre>
    {scene === 'native' && <section aria-label="Native comparison">
      <h2>Native hidden root</h2><ul id="native-hidden" hidden><li><button>Native hidden action</button></li></ul>
      <h2>Library static hidden root</h2><List id="static-hidden" hidden><ListItem primary="Library static hidden" action={{onClick:()=>append({type:'hidden-static'})}} /></List>
      <h2>Library selected hidden root</h2><List id="selection-hidden" hidden selectionMode="single" defaultValue="a" aria-label="Hidden choices"><ListItem value="a" primary="Library hidden selected" /><ListItem value="b" primary="Hidden alternative" /></List>
      <form id="form" onSubmit={e=>{e.preventDefault();append({type:'submit'});}} onReset={()=>append({type:'reset'})}>
        <List aria-label="Form choices" selectionMode="single" defaultValue="a" onValueChange={next=>append({type:'form-value',next})}><ListItem value="a" primary="Form Alpha" /><ListItem value="b" primary="Form Beta" /></List>
        <button type="submit">Submit form</button><button type="reset">Reset form</button>
      </form>
    </section>}
    {scene === 'nested' && <List id="outer-static"><ListItem primary="Nested collection" expansion={{defaultOpen:true,keepMounted:true,content:<List id="nested-list" selectionMode="single" value={nestedValue} aria-label="Nested choices" onValueChange={setNestedValue}><ListItem value="alpha" primary="Nested Alpha"/><ListItem value="delta" primary="Nested Delta"/></List>}} /></List>}
    <Dialog open={dialog} onClose={()=>setDialog(false)} role="dialog" aria-label="Choices integration" fullWidth>
      <DialogTitle>Choices integration</DialogTitle><DialogContent>
        <div className="overlay"><List id="dialog-list" selectionMode="single" aria-label="Dialog choices" defaultValue="a"><ListItem value="a" primary="Dialog Alpha"/><ListItem value="b" primary="Dialog Beta"/></List>
        <Popover aria-label="Nested choices popover" trigger={<button id="open-popover">Nested choices</button>}><List id="popover-list" selectionMode="multiple" aria-label="Popover choices" defaultValue={['a']}><ListItem value="a" primary="Popover Alpha"/><ListItem value="b" primary="Popover Beta"/></List></Popover>
        <button id="close-dialog" onClick={()=>setDialog(false)}>Done</button></div>
      </DialogContent>
    </Dialog>
  </main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
