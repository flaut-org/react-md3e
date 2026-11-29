import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Fab, Button, ThemeProvider, Tooltip, Popover, Dialog } from '@flaut-travel/react-md3e';
import { Fab as SubpathFab } from '@flaut-travel/react-md3e/fab';
import themes from '/stories/themes.generated.json';
import motionSchemes from '/stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const query = new URLSearchParams(location.search);
const direction = query.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const colorScheme = query.get('color') === 'dark' ? 'dark' : 'light';
const brand = query.get('brand') || 'material';
const selectedMotion = query.get('motion') || 'expressive';
const brandTheme = themes[brand] || themes.material;
const motionTheme = motionSchemes[selectedMotion] || motionSchemes.expressive;
const theme = {...brandTheme, ...motionTheme, cssVariables: {...brandTheme.cssVariables, ...motionTheme.cssVariables}};
const sizes = ['small', 'regular', 'medium', 'large'] as const;
const colors = ['primaryContainer','secondaryContainer','tertiaryContainer','primary','secondary','tertiary','surface'] as const;
const log: any[] = [];
(window as any).__qa = { log, version: 'fab-harness-v3' };
function emit(type: string, detail: any = {}) { log.push({time:performance.now(),type,...detail}); document.querySelector('[data-testid="event-log"]')!.textContent=JSON.stringify(log.slice(-5)); }
const add = <svg viewBox="0 0 24 24"><title>Decorative plus</title><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></svg>;

function App() {
  const [size, setSize] = useState<'regular'|'large'>('regular');
  const [disabled, setDisabled] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [mounted, setMounted] = useState(true);
  const actionRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLButtonElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  (window as any).__qa.refs = () => ({action:actionRef.current?.tagName,submit:submitRef.current?.tagName});
  return <>
    <style>{`*{box-sizing:border-box}body{margin:0;font-family:Roboto,Arial,sans-serif}main{padding:24px;background:var(--md-sys-color-surface,#fffbfe);color:var(--md-sys-color-on-surface,#1c1b1f);min-height:100vh}h1{font-size:24px}h2{font-size:18px;margin:0 0 18px}.scene{padding:20px 12px;border:1px solid #8888;border-radius:12px;margin:16px 0}.row{display:flex;align-items:center;gap:24px;flex-wrap:wrap}.cell{display:grid;justify-items:center;gap:12px}.cell small{font-size:12px}button,input{font:inherit}.control{padding:8px}.motion-frame{width:160px;height:160px;display:grid;place-items:center;border:1px dashed #777;flex:none}.constraint{width:96px;height:96px;display:grid;place-items:center;overflow:hidden;transform:translateZ(0);border:1px dashed #777}.scroll-parent{width:100%;max-width:240px;height:120px;overflow:auto;border:1px dashed #777}.scroll-inner{height:260px;padding:18px;display:flex;align-items:center;justify-content:center}pre{max-width:100%;overflow:auto;font-size:11px}[data-dialog-content]{padding:24px;display:grid;gap:20px}form{display:flex;gap:18px;align-items:center;flex-wrap:wrap}`}</style>
    <div data-harness-version="fab-harness-v3" dir={direction}>
    <ThemeProvider theme={theme as any} colorScheme={colorScheme}><main>
      <h1>Fab independent consumer — {brand}/{colorScheme}/{selectedMotion}/{direction}</h1>
      <section className="scene" data-scene="sizes"><h2>Sizes and icon kinds</h2><div className="row">
        {sizes.map(value=><div className="cell" key={value}><Fab data-testid={`size-${value}`} size={value} aria-label={`${value} action`} onClick={()=>emit('size',{size:value})}>{add}</Fab><small>{value}</small></div>)}
        <Fab data-testid="text-icon" aria-label="Text plus action">+</Fab><Fab data-testid="span-icon" aria-label="Font plus action"><span>+</span></Fab>
      </div></section>
      <section className="scene" data-scene="colors"><h2>Color roles</h2><div className="row">
        {colors.map(value=><div className="cell" key={value}><Fab color={value} data-testid={`color-${value}`} aria-label={`${value} action`}>{add}</Fab><small>{value}</small></div>)}
      </div></section>
      <section className="scene" data-scene="states"><h2>States, naming, native behavior</h2><div className="row">
        <Fab data-testid="action" ref={actionRef} aria-label="Create a note" onClick={event=>emit('action',{detail:event.detail})}>{add}</Fab>
        <Fab data-testid="lowered" lowered aria-label="Lowered action">{add}</Fab>
        <Fab data-testid="no-ripple" disableRipple aria-label="No ripple action">{add}</Fab>
        <Fab data-testid="disabled" disabled aria-label="Unavailable action" onClick={()=>emit('disabled')}>{add}</Fab>
        <Fab data-testid="disabled-link" disabled href="#unavailable" aria-label="Unavailable destination" onClick={()=>emit('disabled-link')}>{add}</Fab>
        <Fab data-testid="download" href="./download.txt" download="fab-note.txt" aria-label="Download note">{add}</Fab><span id="named-action">Externally named create</span><Fab data-testid="labelledby" aria-labelledby="named-action">{add}</Fab>
        <Fab data-testid="link" href="#destination" target="_self" rel="nofollow" download={false} aria-label="Open destination" onClick={()=>emit('link')}>{add}</Fab>
      </div></section>
      <section className="scene" data-scene="motion"><h2>Size change and disable during press</h2><div className="row">
        <div data-testid="motion-frame" className="motion-frame"><Fab data-testid="motion-fab" size={size} aria-label="Animated size action">{add}</Fab></div>
        <button className="control" data-testid="set-large" onClick={()=>setSize('large')}>Large</button><button className="control" data-testid="set-regular" onClick={()=>setSize('regular')}>Regular</button>
        {mounted&&<Fab data-testid="dynamic-disabled" disabled={disabled} aria-label="Disable while held" onPointerDown={()=>{setTimeout(()=>setDisabled(true),180);}} onClick={()=>emit('dynamic-click')}>{add}</Fab>}
        <button className="control" data-testid="reenable" onClick={()=>setDisabled(false)}>Enable</button><button className="control" data-testid="remount" onClick={()=>{setMounted(false);setTimeout(()=>setMounted(true),50);setDisabled(false);}}>Remount</button>
      </div></section>
      <section className="scene" data-scene="form"><h2>Native form participation</h2><form data-testid="form" onSubmit={event=>{event.preventDefault(); const submitter=(event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;emit('submit',{value:submitter.value, name:submitter.name, data:[...new FormData(event.currentTarget,submitter).entries()]});}} onReset={()=>emit('reset')}>
        <label>Note title <input data-testid="title-input" name="title" defaultValue="Original"/></label>
        <Fab data-testid="default-form" aria-label="Default form action" onClick={()=>emit('default-form')}>{add}</Fab>
        <Fab data-testid="submit" type="submit" ref={submitRef} name="action" value="create" aria-label="Submit create">{add}</Fab>
        <Fab data-testid="reset" type="reset" aria-label="Reset note">{add}</Fab>
      </form></section>
      <section className="scene" data-scene="constraints"><h2>Constrained parents and overlays</h2><div className="row">
        <div className="constraint" data-testid="constraint"><Fab data-testid="constrained-fab" aria-label="Constrained create" onClick={()=>emit('constrained')}>{add}</Fab></div>
        <div className="scroll-parent" data-testid="scroll-parent"><div className="scroll-inner"><Fab data-testid="scroll-fab" aria-label="Scrolling create" onClick={()=>emit('scroll')}>{add}</Fab></div></div>
        <Tooltip title="Create a helpful note" enterDelay={0}><Fab data-testid="tooltip-fab" aria-label="Create with tooltip">{add}</Fab></Tooltip>
        <Popover aria-label="Create details" trigger={<Fab data-testid="popover-fab" aria-label="Open create details">{add}</Fab>}><Button data-testid="popover-content" onClick={()=>emit('popover-content')}>Use details</Button></Popover>
        <Fab data-testid="dialog-fab" aria-label="Open create dialog" ref={dialogRef} onClick={()=>setDialog(true)}>{add}</Fab>
      </div></section>
      <Dialog open={dialog} onClose={()=>setDialog(false)} role="dialog" aria-labelledby="dialog-title" finalFocus={dialogRef}><div data-dialog-content><h2 id="dialog-title">Create a note</h2><Popover aria-label="Nested options" trigger={<Fab data-testid="nested-fab" aria-label="Open nested options">{add}</Fab>}><Button data-testid="nested-content" onClick={()=>emit('nested-content')}>Use nested option</Button></Popover><Button data-testid="dialog-close" onClick={()=>setDialog(false)}>Close dialog</Button></div></Dialog>
      <pre tabIndex={0} data-testid="event-log" aria-label="Input event log">[]</pre><div id="destination">Destination</div>
    </main></ThemeProvider>
    <section className="scene" data-scene="no-provider"><h2>No-provider subpath import</h2><SubpathFab data-testid="no-provider" aria-label="No provider create">{add}</SubpathFab></section>
    </div>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);
