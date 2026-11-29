import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { IconButton, ThemeProvider, Tooltip, Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import themes from '/stories/themes.generated.json';

const icon = <svg viewBox="0 0 24 24" focusable="false"><title>Decorative star</title><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" /></svg>;
const variants = ['filled', 'tonal', 'outlined', 'standard'] as const;
const sizes = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const;
const widths = ['narrow', 'default', 'wide'] as const;
const logs: any[] = [];
const log = (id: string, event?: any) => logs.push({ id, type: event?.type, detail: event?.detail, pointerType: event?.pointerType, time: performance.now() });

function App() {
  const [selected, setSelected] = useState(false);
  const [square, setSquare] = useState(false);
  const [motion, setMotion] = useState(false);
  const [count, setCount] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mount, setMount] = useState(true);
  const [submissions, setSubmissions] = useState(0);
  const [lastData, setLastData] = useState('');
  const ref = useRef<HTMLButtonElement>(null);
  (window as any).qa = { logs, setDisabled, setMount, ref, state: { selected, square, motion, count, disabled, submissions, lastData }, resetLog: () => logs.splice(0) };

  return <ThemeProvider theme={themes.material as any} colorScheme="light" id="scope" data-harness-version="1">
    <style>{`body{margin:0;font-family:Roboto, sans-serif}#scope{padding:20px;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface);min-height:100vh;box-sizing:border-box}h1{font-size:24px}h2{font-size:18px}section{margin-block:20px;padding:14px;border:1px solid #999;border-radius:8px}.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.adjacent{display:flex;gap:0;width:max-content}.gallery-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-block:12px}.sample{display:flex;align-items:center;flex-direction:column;gap:2px}small{font-size:11px}.themed{padding:14px;border-radius:8px;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface)}.clip{width:120px;overflow:auto;border:1px dashed #777;padding:8px}#events{white-space:pre-wrap;font-size:12px}button:not([data-md3-icon-button]){font:inherit}#controls{scroll-margin-top:8px}`}</style>
    <h1>IconButton independent consumer</h1>
    <section id="controls" aria-labelledby="control-heading"><h2 id="control-heading">Actions and controlled state</h2>
      <div className="row">
        <IconButton id="action" ref={ref} aria-label="Perform action" onClick={e => { log('action',e);setCount(c=>c+1); }} onPointerCancel={e => log('cancel',e)}>{icon}</IconButton>
        <IconButton id="toggle" aria-label="Favorite" variant="tonal" selected={selected} onClick={e=>{log('toggle',e);setSelected(v=>!v);}}>{icon}</IconButton>
        <IconButton id="frozen" aria-label="Frozen favorite" selected={false} onClick={e=>log('frozen',e)}>{icon}</IconButton>
        <IconButton id="square" shape="square" selected={square} aria-label="Square toggle" onClick={e=>{log('square',e);setSquare(v=>!v);}}>{icon}</IconButton>
        <IconButton id="disabled" aria-label="Unavailable action" disabled onClick={e=>log('disabled',e)}>{icon}</IconButton>
        <IconButton id="no-ripple" aria-label="Quiet action" disableRipple onClick={e=>log('quiet',e)}>{icon}</IconButton>
        <IconButton id="labelled" aria-labelledby="long-label">{icon}</IconButton>
        <button id="focus-ref" onClick={()=>ref.current?.focus()}>Focus action ref</button>
      </div>
      <span id="long-label">A long localized action name — зберегти до обраного — حفظ المفضلة</span>
      <output id="count">Actions: {count}</output>
      <div className="row"><IconButton id="motion" aria-label="Motion target" size="medium" selected={motion} onClick={e=>{log('motion',e);setMotion(v=>!v);}}>{icon}</IconButton><IconButton id="neighbor" aria-label="Motion neighbor" size="medium">{icon}</IconButton>
      {mount && <IconButton id="dynamic" aria-label="Dynamic action" disabled={disabled} onClick={e=>log('dynamic',e)}>{icon}</IconButton>}</div>
    </section>
    <section aria-label="Native form"><form id="form" onSubmit={e=>{e.preventDefault();setSubmissions(v=>v+1);setLastData(JSON.stringify(Array.from(new FormData(e.currentTarget,(e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement).entries())));log('submit',e);}}>
      <IconButton id="default-type" aria-label="Default form action" onClick={e=>log('default-form',e)}>{icon}</IconButton>
      <IconButton id="submit" aria-label="Submit form" type="submit" name="intent" value="save">{icon}</IconButton>
      <IconButton id="disabled-submit" aria-label="Disabled submit" type="submit" disabled>{icon}</IconButton>
      <output id="submissions">Submissions: {submissions} {lastData}</output></form></section>
    <section aria-label="Target layout"><h2>Adjacent XS targets and constrained XL</h2><div className="adjacent" id="adjacent">{[0,1,2,3].map(n=><IconButton key={n} id={'adjacent-'+n} aria-label={'Adjacent action '+n} size="extraSmall" width="narrow" onClick={e=>log('adjacent-'+n,e)}>{icon}</IconButton>)}</div>
      <div className="clip" id="constrained"><IconButton id="xl-wide" aria-label="Constrained large action" size="extraLarge" width="wide" onClick={e=>log('xl',e)}>{icon}</IconButton></div></section>
    <section id="integration" aria-label="Overlay integration"><h2>Tooltip and nested modal</h2><div className="row"><Tooltip title="Extra action description" enterDelay={0}><IconButton id="tooltip" aria-label="Described action" onClick={e=>log('tooltip',e)}>{icon}</IconButton></Tooltip><IconButton id="open-dialog" aria-label="Open task dialog" onClick={()=>setOpen(true)}>{icon}</IconButton></div>
      <Dialog open={open} onClose={()=>setOpen(false)}><DialogTitle>Icon action task</DialogTitle><DialogContent><Tooltip title="Close this task" enterDelay={0}><IconButton id="close-dialog" aria-label="Close task dialog" onClick={()=>setOpen(false)}>{icon}</IconButton></Tooltip><IconButton id="dialog-action" aria-label="Modal action" onClick={e=>log('modal',e)}>{icon}</IconButton></DialogContent></Dialog>
    </section>
    <section id="themes" aria-label="Theme states"><h2>Material light, dark, expressive dark</h2>{(['light','dark','expressive'] as const).map(mode=><ThemeProvider key={mode} theme={(mode==='expressive'?themes.expressive:themes.material) as any} colorScheme={mode==='light'?'light':'dark'} className="themed" id={'theme-'+mode}><div className="row">{variants.flatMap(variant=>[undefined,false,true].map((pressed,i)=><IconButton key={variant+i} id={`${mode}-${variant}-${i}`} aria-label={`${mode} ${variant} ${String(pressed)}`} variant={variant} selected={pressed}>{icon}</IconButton>))}</div></ThemeProvider>)}</section>
    <section id="gallery" aria-label="Size and width matrix"><h2>Exact size and width matrix</h2>{sizes.map(size=><div key={size} className="gallery-row">{widths.flatMap(width=>variants.map(variant=><div className="sample" key={width+variant}><IconButton id={`g-${size}-${width}-${variant}`} aria-label={`${size} ${width} ${variant}`} size={size} width={width} variant={variant}>{icon}</IconButton><small>{size} {width} {variant}</small></div>))}</div>)}</section>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
