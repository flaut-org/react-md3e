import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Radio, RadioGroup, ThemeProvider, Button, Dialog, DialogTitle, DialogContent, Popover, PopoverClose } from '@flaut-travel/react-md3e';
import themes from './themes.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const scenario = params.get('case') || 'keyboard';
const row = params.get('row') === 'true';
const dir = params.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const colorScheme = params.get('theme') === 'dark' ? 'dark' : 'light';
const scheme = params.get('motion') === 'standard' ? 'standard' : 'expressive';
const theme = themes[scheme];
const logs: any[] = [];
(window as any).__rgEvents = logs;
const log = (kind: string, details: any) => logs.push({ time: performance.now(), kind, ...details });

function Choices({ prefix = 'main', value, disabled = false, readOnly = false, custom = false, removed = false }: any) {
  const options = custom ? ['a', 'b', 'ro', 'd'] : ['a', 'b', 'c'];

  return options.filter((item) => !(removed && item === 'b')).map((item) => (
    <label key={item} data-option={item} id={`${prefix}-label-${item}`}>
      <Radio value={item} id={`${prefix}-${item}`} data-radio-id={`${prefix}-${item}`} aria-label={`${prefix} ${item}`} disabled={item === 'd' ? true : disabled} readOnly={item === 'ro' ? true : readOnly} error={scenario === 'error'} aria-describedby={scenario === 'error' ? 'help' : undefined} />
      <span data-label-text={item}>{scenario === 'layout' ? ({ a: 'Economy with flexible changes and an extra cabin bag', b: 'Business class with additional luggage allowance', c: 'Перший клас із можливістю змінити маршрут' } as any)[item] : `Option ${item.toUpperCase()}`}</span>
    </label>
  ));
}

function Primary() {
  const [value, setValue] = useState<string | null>(scenario === 'null' ? null : 'a');
  const [removed, setRemoved] = useState(false);
  const [disabledB, setDisabledB] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const isControlled = ['controlled', 'held', 'null', 'dynamic'].includes(scenario);
  const isEmpty = ['empty', 'required', 'external'].includes(scenario);
  const group = (
    <RadioGroup
      id="main-group" ref={groupRef} data-contract="native-div" className="contract-group"
      aria-labelledby="group-label" aria-describedby="help" aria-invalid={scenario === 'error' || undefined}
      value={isControlled ? value : undefined} defaultValue={isControlled || isEmpty ? undefined : 'a'}
      name="choice" form={scenario === 'external' ? 'main-form' : undefined}
      required={scenario === 'required' || scenario === 'external'}
      disabled={scenario === 'disabled'} readOnly={scenario === 'readonly'} row={row} dir={dir}
      hidden={scenario === 'hidden'}
      onClick={(event) => log('root-click', { target: (event.target as Element).id })}
      onFocus={(event) => log('root-focus', { target: (event.target as Element).id })}
      onChange={(event, next) => {
        log('change', { next, type: event.type, native: event instanceof Event, constructor: event.constructor.name, defaultPreventedBefore: event.defaultPrevented });
        if (scenario === 'cancel') {
          event.preventDefault();
        }
        if (['controlled', 'null', 'dynamic'].includes(scenario)) {
          setValue(next);
        }
      }}
    >
      {scenario === 'dynamic' ? ['a', 'b', 'c'].filter((item) => !(removed && item === 'b')).map((item) => <label data-option={item} key={item}><Radio value={item} id={`main-${item}`} data-radio-id={`main-${item}`} aria-label={`main ${item}`} disabled={item === 'b' && disabledB}/><span data-label-text={item}>Option {item.toUpperCase()}</span></label>) : <Choices custom={scenario === 'keyboard' || scenario === 'reentry'}/>} 
    </RadioGroup>
  );

  useEffect(() => { groupRef.current?.setAttribute('data-ref-native', String(groupRef.current instanceof HTMLDivElement)); }, []);

  return <>
    <h1>RadioGroup diagnostic: {scenario}</h1><h2 id="group-label">Travel cabin</h2><p id="help">Choose one cabin option.</p>
    <form id="main-form" onSubmit={(event) => { event.preventDefault(); log('submit', { data: [...new FormData(event.currentTarget)] }); }} onReset={() => log('reset', {})}>
      <input id="before" aria-label="Before group text sentinel" defaultValue="Before group"/>
      <div id="constrained" style={scenario === 'layout' ? { width: params.get('width') === '180' ? 180 : '100%', maxWidth: '100%', fontSize: params.get('large') === 'true' ? '32px' : undefined } : undefined}>{scenario !== 'external' && group}</div>
      <input id="after" aria-label="After group text sentinel" defaultValue="After group"/>
      <button id="reset" type="reset">Reset form</button><button id="submit" type="submit">Submit form</button>
      <fieldset id="native-comparison"><legend>Bare native reset comparison</legend>
        <label><input id="native-a" type="radio" name="native" value="a" defaultChecked/> Native A</label>
        <label><input id="native-b" type="radio" name="native" value="b"/> Native B</label>
      </fieldset>
    </form>
    {scenario === 'external' && group}
    {scenario === 'hidden' && <div id="native-hidden" hidden><button>Native hidden child</button></div>}
    <output id="controlled-value">{String(value)}</output>
    {scenario === 'dynamic' && <><button id="remove-b" onClick={() => setRemoved((state) => !state)}>Toggle B presence</button><button id="disable-b" onClick={() => setDisabledB((state) => !state)}>Toggle B disabled</button><button id="set-null" onClick={() => setValue(null)}>Clear controlled choice</button></>}
  </>;
}

function FieldsetCase() {
  return <><h1>Disabled fieldset integration</h1><form id="fieldset-form"><fieldset disabled id="disabled-fieldset"><legend>First legend
    <RadioGroup id="legend-group" aria-label="Legend group" name="legend" defaultValue="a" onChange={(event, next) => log('legend-change', { next, type: event.type })}><Choices prefix="legend"/></RadioGroup>
    <label><input type="radio" name="native-legend" value="a" id="native-legend-a" defaultChecked/>Native first legend A</label><label><input type="radio" name="native-legend" value="b" id="native-legend-b"/>Native first legend B</label>
  </legend><RadioGroup id="fieldset-group" aria-label="Disabled fieldset group" name="fieldset" defaultValue="a" onChange={(event, next) => log('fieldset-change', { next, type: event.type })}><Choices prefix="fieldset"/></RadioGroup><label><input type="radio" name="native-fieldset" value="a" id="native-fieldset-a" defaultChecked/>Native disabled A</label><label><input type="radio" name="native-fieldset" value="b" id="native-fieldset-b"/>Native disabled B</label></fieldset><button type="reset">Reset fieldset</button></form></>;
}

function OverlayCase() {
  const [open, setOpen] = useState(false);
  return <><h1>Nested integration</h1><Button id="open-dialog" onClick={() => setOpen(true)}>Open cabin dialog</Button><Dialog open={open} onClose={() => setOpen(false)}><DialogTitle>Cabin dialog</DialogTitle><DialogContent><RadioGroup id="sibling-group" aria-label="Sibling group" defaultValue="a"><Choices prefix="sibling"/></RadioGroup><Popover aria-label="Cabin popover" trigger={<button id="open-popover">Choose cabin in popover</button>}><form id="popover-form"><RadioGroup id="overlay-group" name="overlay" aria-label="Overlay cabin" defaultValue="a" onChange={(event, next) => log('overlay-change', { next, type: event.type })}><Choices prefix="overlay"/></RadioGroup></form><PopoverClose>Close choices</PopoverClose></Popover><button id="close-dialog" onClick={() => setOpen(false)}>Close cabin dialog</button></DialogContent></Dialog></>;
}

function App() {
  return <ThemeProvider theme={theme as any} colorScheme={colorScheme} dir={dir} data-harness-version="radio-group-v4"><style>{`
    *{box-sizing:border-box} body{margin:0;font-family:Roboto,Arial,sans-serif} [data-harness-version]{min-height:100vh;padding:24px;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface)} h1{font-size:24px} h2{font-size:20px} form>button{margin:8px;padding:8px} .contract-group{margin:8px 0} label{display:flex;align-items:center;gap:8px;line-height:1.5} [data-label-text]{min-width:0;overflow-wrap:normal} #native-comparison{margin-top:24px} #constrained{border:1px solid transparent} output{display:block;margin-top:12px} #legend-group{max-width:300px}
  `}</style>{scenario === 'fieldset' ? <FieldsetCase/> : scenario === 'overlay' ? <OverlayCase/> : <Primary/>}</ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App/>);
