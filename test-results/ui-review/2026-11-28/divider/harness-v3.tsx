import React from 'react';
import { createRoot } from 'react-dom/client';
import { Divider } from '@flaut-travel/react-md3e/divider';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

const cases = [
  {id:'block8',height:8,variant:'fullWidth'},
  {id:'block12',height:12,variant:'fullWidth'},
  {id:'block24',height:24,variant:'fullWidth'},
  {id:'block24-font32',height:24,fontSize:32,variant:'fullWidth'},
  {id:'flex8',height:8,flex:true,variant:'fullWidth'},
  {id:'block64-inset',height:64,variant:'inset'},
  {id:'block64-middle',height:64,variant:'middle'},
  {id:'flex64-middle',height:64,flex:true,variant:'middle'},
] as const;

createRoot(document.getElementById('root')!).render(<ThemeProvider colorScheme="light" data-harness-version="divider-v3">
  <style>{`body{margin:0;font-family:Arial,sans-serif}main{padding:24px;color:var(--md-sys-color-on-surface);background:var(--md-sys-color-surface)}h1{font-size:24px}h2{font-size:16px;margin:0 0 6px}.matrix{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px}.case{min-height:160px}.parent{width:160px;background:#0098ff33;outline:1px dashed #1676ab}.ruler{width:160px;height:1px;background:#ff000080;margin-top:12px}.probe{color:CanvasText}.wide{max-width:100%;background:#0098ff22;margin:14px 0}.focus{padding:14px 0;border-top:1px solid #888} @media(max-width:700px){.matrix{grid-template-columns:repeat(2,minmax(0,1fr))}}`}</style>
  <main><h1>Divider definite-height boundaries</h1><p>Blue marks the configured parent. Red marks twelve pixels after its bottom.</p><div className="matrix">
    {cases.map(c=><section className="case" key={c.id}><h2>{c.id}</h2><div className="parent" data-parent={c.id} style={{height:c.height,fontSize:'fontSize' in c?c.fontSize:16,display:'flex' in c?'flex':'block',alignItems:'center'}}><Divider orientation="vertical" variant={c.variant} flexItem={'flex' in c} data-testid={c.id}/></div><div className="ruler"/></section>)}
  </div>
  <section><h2>Bare styled hr control</h2><div className="parent" data-parent="bare8" style={{height:8}}><hr data-testid="bare8" style={{margin:0,border:0,width:1,height:'100%',background:'#000'}}/></div></section>
  <section className="focus"><h2>Default native keyboard paths</h2><button id="divider-button-before">Before Divider</button><Divider data-testid="button-divider"/><button id="divider-button-after">After Divider</button></section>
  <section className="focus"><button id="bare-button-before">Before bare hr</button><hr/><button id="bare-button-after">After bare hr</button></section>
  <section className="focus"><input aria-label="Before Divider" id="divider-input-before"/><Divider/><input aria-label="After Divider" id="divider-input-after"/></section>
  <section><h2>Horizontal width bounds</h2>{[64,160,319.5,720].map(w=><div className="wide" style={{width:w}} data-parent={`width-${w}`} key={w}><Divider variant="middle" data-testid={`width-${w}`}/></div>)}</section>
  <div aria-hidden="true" className="probe" data-testid="canvas-probe"/>
  </main>
</ThemeProvider>);
