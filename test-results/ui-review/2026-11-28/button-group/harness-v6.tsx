import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ButtonGroup, ButtonGroupButton, Button, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import '@fontsource/roboto/700.css';
import themes from './themes.json';

const q = new URLSearchParams(location.search);
const scenario = q.get('scenario') || 'main';
const qa = (window as any).__qa = { version: 'button-group-v6', logs: [], refTag: '', loadedAt: new Date().toISOString() };
const log = (name: string, detail: any = {}) => qa.logs.push({ time: performance.now(), name, ...detail });
const sizes = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const;
const dir = q.get('dir') || 'ltr';
const width = Number(q.get('width') || 640);
const themeKey = q.get('theme') || q.get('motion') || 'expressive';
const theme = (themes as any)[themeKey];
const scheme = q.get('scheme') === 'dark' ? 'dark' : 'light';
const common = { variant: q.get('variant') || 'connected', size: q.get('size') || 'small', buttonVariant: q.get('buttonVariant') || 'tonal', orientation: q.get('orientation') || 'horizontal', fullWidth: q.get('fullWidth') !== 'false' } as any;
const labels = q.has('long') ? ['First destination with extra information', 'Київ – 東京', 'Return flight'] : ['One', 'Two', 'Three', 'Four'];
const count = Number(q.get('count') || 3);
const mode = q.get('mode') || 'single';

function Subject({ id = 'subject', extra = {} as any }: {id?: string; extra?: any}) {
  const [controlled, setControlled] = useState<any>(mode === 'multiple' ? ['a'] : 'a');
  const initial = q.get('initial') || 'a';
  const stateProps = mode === 'none' ? {} : q.has('controlled') ? { value: controlled } : { defaultValue: mode === 'multiple' ? [initial] : initial };
  const change = (event: Event, value: any) => {
    log(`${id}-change`, { value, type: event.type, cancelable: event.cancelable, wasPrevented: event.defaultPrevented });
    if (q.get('cancel') === 'false') return false;
    if (q.get('cancel') === 'prevent') { event.preventDefault(); return; }
    if (q.get('controlled') === 'accept') setControlled(value);
  };
  return <ButtonGroup id={id} data-testid={id} aria-label={id} {...common} selectionMode={mode as any}
    disabled={q.has('disabled')} allowEmpty={q.has('allowEmpty')} {...stateProps}
    {...(mode !== 'none' ? { onChange: change } : {})}
    ref={node => { if (node) qa.refTag = node.tagName; }}
    onClick={e => log(`${id}-rootclick`, { target: (e.target as HTMLElement).closest('button')?.id })}
    {...extra}>
    {Array.from({length: count}, (_, i) => <ButtonGroupButton id={`${id}-${'abcd'[i]}`} key={i} value={'abcd'[i]}
      disabled={q.get('disabledChild') === 'abcd'[i]} shape={q.get('shape') === 'square' ? 'square' : 'round'}
      onClick={e => log(`${id}-click`, { value: 'abcd'[i], type: e.type })}>{labels[i]}</ButtonGroupButton>)}
  </ButtonGroup>;
}

function Geometry() {
  return <div id="geometry-grid">{(['connected', 'standard'] as const).map(variant => <section key={variant}><h2>{variant}</h2>
    {sizes.map(size => <div className="geometry-row" key={size}>
      <span className="size-label">{size}</span>
      <ButtonGroup id={`${variant}-${size}`} aria-label={`${variant} ${size}`} variant={variant} size={size} buttonVariant={(q.get('buttonVariant') || 'tonal') as any} defaultValue="a" fullWidth>
        {['a', 'b', 'c'].map(value => <ButtonGroupButton key={value} id={`${variant}-${size}-${value}`} value={value} shape={q.get('shape') === 'square' ? 'square' : 'round'}>{value.toUpperCase()}</ButtonGroupButton>)}
      </ButtonGroup>
    </div>)}
  </section>)}</div>;
}

function Native() {
  const [cancelReset, setCancelReset] = useState(false);
  return <>
    <h2>Native div visibility and inertness</h2>
    <ButtonGroup id="hidden-group" aria-label="Hidden group" hidden><ButtonGroupButton value="a" id="hidden-child">Hidden group action</ButtonGroupButton></ButtonGroup>
    <div id="bare-hidden" hidden><button id="bare-hidden-child">Bare hidden action</button></div>
    <ButtonGroup id="inert-group" aria-label="Inert group" inert><ButtonGroupButton value="a" id="inert-child" onClick={() => log('inert-activation')}>Inert group action</ButtonGroupButton></ButtonGroup>
    <span id="labelled-group-name">Labelled group name</span>
    <ButtonGroup id="labelled-group" aria-labelledby="labelled-group-name"><ButtonGroupButton value="a">Named child</ButtonGroupButton></ButtonGroup>
    <h2>Native disabled fieldset</h2>
    <fieldset disabled><legend>First legend <ButtonGroup id="legend-group" aria-label="Legend group"><ButtonGroupButton id="legend-a" value="a" onClick={() => log('legend-activation')}>Legend action</ButtonGroupButton></ButtonGroup><button id="bare-legend" onClick={() => log('bare-legend-activation')}>Bare legend action</button></legend>
      <ButtonGroup id="fieldset-group" aria-label="Fieldset group" onChange={() => log('fieldset-change')}><ButtonGroupButton id="fieldset-a" value="a">Disabled fieldset action</ButtonGroupButton></ButtonGroup>
      <button id="bare-fieldset" onClick={() => log('bare-fieldset-activation')}>Bare disabled fieldset</button>
    </fieldset>
    <h2>Native actions in form</h2>
    <form id="native-form" onSubmit={e => { e.preventDefault(); log('submit', {submitter: (e.nativeEvent as SubmitEvent).submitter?.id}); }} onReset={e => { log('reset-react', {cancel: cancelReset}); if (cancelReset) e.preventDefault(); queueMicrotask(() => log('reset-after', {defaultPrevented: e.defaultPrevented, value: (document.querySelector('#editable') as HTMLInputElement).value})); }}>
      <input id="editable" name="note" aria-label="Native editable" defaultValue="initial" />
      <ButtonGroup id="form-group" aria-label="Form actions" selectionMode="none" variant="standard">
        <ButtonGroupButton id="ordinary" value="ordinary" onClick={() => log('ordinary')}>Ordinary</ButtonGroupButton>
        <ButtonGroupButton id="submit" value="submit" type="submit">Submit</ButtonGroupButton>
        <ButtonGroupButton id="reset" value="reset" type="reset">Reset</ButtonGroupButton>
      </ButtonGroup>
      <button id="bare-submit" type="submit">Bare submit</button><button id="bare-reset" type="reset">Bare reset</button>
    </form>
    <label><input id="cancel-reset" type="checkbox" checked={cancelReset} onChange={e => setCancelReset(e.target.checked)} />Cancel reset</label>
    <form id="selection-form"><ButtonGroup id="selection-form-group" aria-label="Selection only" defaultValue="a"><ButtonGroupButton value="a">A</ButtonGroupButton><ButtonGroupButton value="b">B</ButtonGroupButton></ButtonGroup></form>
  </>;
}

function Integration() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  return <>
    <div id="clip-parent" style={{ width:'100%', padding:16, overflow:'hidden', transform:'translateZ(0)' }}><Subject id="constrained" /></div>
    <div id="scroll-parent" style={{width:'100%',maxHeight:130,overflow:'auto'}}><div style={{height:70}}>Scroll content</div><Subject id="scrolled"/><div style={{height:70}}>End</div></div>
    <Button id="open-dialog" ref={opener} onClick={() => setOpen(true)}>Open dialog</Button>
    <Dialog open={open} onClose={() => setOpen(false)} finalFocus={opener} aria-label="Group dialog"><DialogTitle>Group dialog</DialogTitle><DialogContent>
      <Popover trigger={<Button id="open-popover">Open group popover</Button>} aria-label="Group popover"><div style={{width:280,maxWidth:'100%'}}><Subject id="nested"/><Button id="inside-action" onClick={() => log('inside-action')}>Nested action</Button></div></Popover>
      <Button id="close-dialog" onClick={() => setOpen(false)}>Close dialog</Button>
    </DialogContent></Dialog>
  </>;
}

function MotionControl() { const [bounded,setBounded]=useState(false);return <div id="motion-controls" style={{marginTop:16}}><button id="radius-bounded" onClick={()=>setBounded(!bounded)} style={{display:'inline-block',height:40,width:160,border:'1px solid black',background:'lightgray',borderRadius:bounded?'20px':'8px',transition:'border-radius var(--md-sys-motion-spring-fast-spatial-duration) var(--md-sys-motion-spring-fast-spatial-easing)'}}>Bounded radius</button><Button id="standalone-selected" selected>Standalone selected</Button><Button id="standalone-unselected" selected={false}>Standalone normal</Button><button id="bare-highlight-direct" aria-pressed="true" style={{background:'Highlight',color:'HighlightText',height:40}}>Native highlight direct</button><button id="bare-highlight-span" aria-pressed="true" style={{background:'Highlight',color:'HighlightText',height:40}}><span>Native highlight span</span></button></div>; }
const style = `*{box-sizing:border-box}body{margin:0;font-family:Roboto,sans-serif}main{padding:24px;min-height:100vh}h1{font-size:24px;margin:0 0 16px}h2{font-size:18px;margin:16px 0 8px}.frame{inline-size:min(100%,${width}px);padding:0}.geometry-row{margin:8px 0 16px}.size-label{display:block;margin:4px 0}.sentinel{margin:8px 0;max-width:100%}.outside{margin-top:12px;width:100%;height:24px;background:color-mix(in srgb,currentColor 12%,transparent)}.row{margin:16px 0}button{font-family:inherit}fieldset{margin-top:16px}#bare-auto,#bare-none{background:rgb(85,26,139);color:white;padding:12px}#bare-none{forced-color-adjust:none}`;

createRoot(document.getElementById('root')!).render(<ThemeProvider theme={theme} colorScheme={scheme} dir={dir} data-harness-version="button-group-v6">
  <style>{style}</style><main><h1>ButtonGroup independent QA — {scenario}</h1><div className="frame" id="frame">
  <input id="before" className="sentinel" aria-label="Before group" defaultValue="Before group" />
  {scenario === 'geometry' ? <Geometry/> : scenario === 'native' ? <Native/> : scenario === 'integration' ? <Integration/> : <><Subject/>{q.has('longControl') && <div id="plain-controls" style={{display:'flex',gap:2,marginTop:16}}>{labels.slice(0,count).map((label,i)=><Button id={`plain-${i}`} key={i} variant="tonal">{label}</Button>)}</div>}{q.has('longControl') && <><p>Ordinary Button constrained to the same212px:</p><Button id="same-width-control" variant="tonal" selected shape="square" style={{width:212}}>{labels[0]}</Button><p>Same212px ordinary Button as a flex item:</p><div style={{display:'flex'}}><Button id="same-width-flex-control" variant="tonal" selected shape="square" style={{flex:'0 0 212px'}}>{labels[0]}</Button></div><p>Same640px row, content-aware flexible widths:</p><div id="content-aware-controls" style={{display:'flex',gap:2}}>{labels.slice(0,count).map((label,i)=><Button id={'content-aware-'+i} key={i} variant="tonal" style={{flex:'1 1 auto'}}>{label}</Button>)}</div></>}<div id="outside" className="outside">Outside layout sentinel</div></>}
  {q.has('motionControl') && <MotionControl/>}<input id="after" className="sentinel" aria-label="After group" defaultValue="After group" />
  <div className="row" id="native-keyboard-controls"><input id="native-before" aria-label="Before native"/><button id="native-a">Bare A</button><button id="native-b">Bare B</button><input id="native-after" aria-label="After native"/></div>
  <div id="color-controls"><button id="bare-auto">Native colors auto</button><button id="bare-none">Native colors none</button></div>
  </div></main>
</ThemeProvider>);
