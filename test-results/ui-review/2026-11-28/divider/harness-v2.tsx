import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Divider, ThemeProvider, Dialog, Popover, PopoverClose } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';

const events: string[] = [];
(window as any).dividerEvents = events;

const css = `
body { margin:0; font-family:Roboto,Arial,sans-serif; }
* { box-sizing:border-box; }
main { padding:20px; max-width:900px; margin:0 auto; }
h1 { font-size:24px; margin:0 0 12px; } h2 { font-size:18px; margin:12px 0 8px; }
button { font:inherit; padding:7px; }
.scope { color:var(--md-sys-color-on-surface); background:var(--md-sys-color-surface); }
.cards { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.card { padding:12px; border:1px solid #8888; border-radius:8px; min-width:0; }
.sample { margin:8px 0; background:var(--md-sys-color-surface-container); }
.label { font-size:13px; padding:6px 0; }
.narrow { width:64px; } .fractional { width:319.5px; max-width:100%; }
.vrow { display:flex; gap:10px; align-items:center; }
.vrow>span { min-width:0; flex:1; }
.fixed { height:96px; }
.long { font-size:200%; overflow-wrap:anywhere; }
.motionbox { width:420px; max-width:100%; background:var(--md-sys-color-surface-container-high); transition:width 360ms linear,transform 360ms linear; }
.motionbox>div { height:28px; line-height:28px; }
.motionbox.small { width:220px; transform:translateX(40px); }
.clip { width:160px; overflow:hidden; transform:translateX(3px); }
.scroll { height:64px; overflow:auto; width:160px; }
.scroll>div { height:150px; }
.tokenprobe { color:var(--md-sys-color-outline-variant); }
.canvasprobe { color:CanvasText; }
.overlayContent { width:260px; max-width:100%; padding:12px; }
@media(max-width:600px) { .cards { grid-template-columns:1fr; } main { padding:12px; } }
@media(prefers-reduced-motion:reduce) { .motionbox { transition:none; } }
`;

function App() {
  const [decorative, setDecorative] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [small, setSmall] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [hidden, setHidden] = useState(true);

  return <ThemeProvider className="scope" colorScheme="light" data-harness-version="divider-v2">
    <style>{css}</style>
    <main>
      <h1>Divider independent QA</h1>
      <div className="cards">
        {(['ltr', 'rtl'] as const).map(dir => <section className="card" dir={dir} key={dir} aria-label={`${dir} variants`}>
          <h2>{dir} horizontal variants</h2>
          {(['fullWidth', 'inset', 'middle'] as const).map(variant => <div className="sample" data-parent={`${dir}-${variant}`} key={variant}>
            <div className="label">{variant} above / فوق</div>
            <Divider data-testid={`${dir}-${variant}`} variant={variant} />
            <div className="label">Below / تحت</div>
          </div>)}
        </section>)}
        <section className="card" aria-label="vertical scenarios">
          <h2>Vertical</h2>
          <div className="vrow fixed" data-parent="vertical-fixed"><span>First</span><Divider orientation="vertical" data-testid="vertical-fixed" /><span>Second</span></div>
          <div className="vrow" data-parent="vertical-flex"><span className="long">Long wrapping content</span><Divider orientation="vertical" flexItem data-testid="vertical-flex" /><span>Second group</span></div>
          <div className="vrow fixed" data-parent="vertical-middle"><span>Middle</span><Divider orientation="vertical" variant="middle" flexItem data-testid="vertical-middle" /><span>Insets?</span></div>
        </section>
        <ThemeProvider className="card scope" colorScheme="dark" data-testid="dark-scope">
          <h2>Nested dark scope</h2>
          <p>Above dark boundary</p><Divider data-testid="dark-divider" /><p>Below dark boundary</p>
          <span className="tokenprobe" data-testid="dark-probe" aria-hidden="true" />
        </ThemeProvider>
        <section className="card" aria-label="boundaries">
          <h2>Boundary widths</h2>
          <div className="sample narrow" data-parent="narrow"><Divider variant="middle" data-testid="narrow" /></div>
          <div className="sample fractional" data-parent="fractional"><Divider variant="inset" data-testid="fractional" /></div>
          <div className="sample" style={{width:24}} data-parent="subminimum"><Divider variant="middle" data-testid="subminimum" /></div>
          <div className="clip" data-parent="clip"><p>Hidden, transformed parent</p><Divider data-testid="clip" /><p>After</p></div>
          <div className="scroll" tabIndex={0} aria-label="Scrollable boundary example" data-parent="scroll"><div><p>Scroll parent</p><Divider data-testid="scroll" /><p>After</p></div></div>
        </section>
        <section className="card" aria-label="native and semantic">
          <h2>Native and semantic</h2>
          <button type="button" id="before">Before separator</button>
          <Divider data-testid="semantics" decorative={decorative} orientation={vertical ? 'vertical' : 'horizontal'} style={vertical ? {height:40} : undefined} />
          <button type="button" id="after">After separator</button>
          <div><button id="toggle-decorative" onClick={() => setDecorative(v => !v)}>Toggle decorative</button><button id="toggle-orientation" onClick={() => setVertical(v => !v)}>Toggle orientation</button></div>
          <Divider id="forwarded" data-testid="forwarded" title="Native forwarded rule" className="consumer-divider" style={{backgroundColor:'#d00',height:12,marginBlock:8}} ref={node => { (window as any).dividerRef = node; }} onClick={() => events.push('click')} onPointerDown={() => events.push('pointerdown')} />
          <div>Native hidden controls (hidden by default)</div>
          <Divider hidden={hidden} data-testid="hidden-divider" />
          <hr hidden={hidden} data-testid="hidden-native" />
          <button id="toggle-hidden" onClick={() => setHidden(v => !v)}>Toggle hidden</button>
          <span className="tokenprobe" data-testid="light-probe" aria-hidden="true" /><span className="canvasprobe" data-testid="canvas-probe" aria-hidden="true" />
        </section>
      </div>
      <section aria-label="dynamic parent"><h2>Dynamic parent</h2><button id="animate" onClick={() => setSmall(v => !v)}>Resize parent</button>
        <div className={`motionbox ${small ? 'small' : ''}`} data-testid="motion-parent"><div data-testid="motion-before">Content before</div><Divider variant="middle" data-testid="motion-divider" /><div data-testid="motion-after">Content after</div></div>
      </section>
      <section aria-label="overlay integration"><h2>Overlay integration</h2><button id="open-dialog" onClick={() => setDialogOpen(true)}>Open container</button>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} role="dialog" aria-label="Divider integration container">
          <div className="overlayContent" data-testid="dialog-content"><p>First dialog group</p><Divider data-testid="dialog-divider" /><p>Second dialog group</p>
            <Popover aria-label="Nested divider options" trigger={<button id="open-popover">Open nested options</button>}><div data-testid="popover-content"><p>First option group</p><Divider data-testid="popover-divider" /><p>Second option group</p><PopoverClose>Done</PopoverClose></div></Popover>
            <button id="close-dialog" onClick={() => setDialogOpen(false)}>Close container</button>
          </div>
        </Dialog>
      </section>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
