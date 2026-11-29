import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Card, CardMedia, CardContent, CardActionArea, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

declare global {
  interface Window { qaEvents: any[]; qaRefs: Record<string, any>; }
}
window.qaEvents = [];
window.qaRefs = {};
const image = new URL('./marked.svg', import.meta.url).href;
const portrait = new URL('./portrait.svg', import.meta.url).href;
const longAlt = 'بحيرة جبلية عند غروب الشمس — Alpine lake with a long complete alternative description retained even in a narrow broken image frame.';
const log = (type: string) => (event: any) => window.qaEvents.push({ type, id: event.currentTarget.id, src: event.currentTarget.currentSrc, time: performance.now() });
const ref = (name: string) => (node: HTMLImageElement | null) => { if (node) { window.qaRefs[name] = { tag: node.tagName, id: node.id, constructor: node.constructor.name }; } };

function App() {
  const [hidden, setHidden] = useState(true);
  const [compact, setCompact] = useState(false);
  const [source, setSource] = useState(image);
  const [dialog, setDialog] = useState(false);
  const change = (kind: string) => setSource(`/qa-media/image.svg?kind=${kind}&seq=${Date.now()}`);

  return <ThemeProvider colorScheme="light" data-harness-version="card-media-v2">
    <style>{`
      * { box-sizing:border-box; } body { margin:0; font-family:Roboto, sans-serif; background:#faf8fb; color:#1c1b1f; }
      main { padding:20px; } h1 { font-size:24px; } h2 { font-size:16px; margin:12px 0; } p { margin:0; }
      button { margin:4px; padding:8px; } .grid { display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start; }
      .panel { width:320px; max-width:100%; } .narrow { width:160px; } .native-like { display:block; inline-size:100%; max-inline-size:100%; object-fit:cover; }
      .section { margin-block:24px; } .label { font-size:14px; margin:8px 0; } .test-card { width:100%; }
      .motion-parent { width:260px; max-width:100%; transition:width 300ms linear; } .motion-parent.compact { width:180px; }
      .hidden-box { width:260px; border:2px solid #776; padding:6px; margin-bottom:12px; } .hidden-box p { font-size:14px; }
      .input-row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; } .input-row img { max-width:100px; }
      .clip-parent { width:180px; max-width:100%; overflow:hidden; } .scroll-parent { width:180px; height:240px; overflow:auto; }
      .enlarged { font-size:200%; overflow-wrap:anywhere; width:160px; } .enlarged h3 { font-size:1em; margin:0; }
      @media (prefers-reduced-motion:reduce) { .motion-parent { transition:none; } }
    `}</style>
    <main>
      <h1>CardMedia public-image contract</h1>
      <div id="controls"><button id="resize" onClick={() => setCompact(!compact)}>Resize parent</button><button id="toggle-hidden" onClick={() => setHidden(!hidden)}>Toggle hidden</button><button id="pending" onClick={() => change('good')}>Load delayed source</button><button id="fail" onClick={() => change('bad')}>Fail source</button><button id="recover" onClick={() => change('recover')}>Recover source</button><button id="open-dialog" onClick={() => setDialog(true)}>Open media dialog</button></div>
      <section className="section" aria-label="Sizing and crops"><div className="grid" id="sizing">
        <div className="panel"><h2>Intrinsic 2:1 / full width</h2><Card id="natural-card" className="test-card"><CardMedia id="natural" src={image} alt="Three color panels and a round center marker" ref={ref('natural')} className="caller-marker" data-caller="preserved" title="Native image title" decoding="async" onLoad={log('load')} /><CardContent id="natural-content">Image followed by content.</CardContent></Card></div>
        <div className="panel narrow"><h2>Portrait / intrinsic</h2><Card id="portrait-card"><CardMedia id="portrait" src={portrait} alt="Portrait with a round marker" /><CardContent>Portrait content.</CardContent></Card></div>
        <div className="panel narrow"><h2>Square crop</h2><Card><CardMedia id="square" src={image} alt="Center crop" style={{ aspectRatio:'1', height:'auto' }} /><CardContent>Aspect ratio1:1.</CardContent></Card></div>
        <div className="panel narrow"><h2>Fixed left crop</h2><Card><CardMedia id="crop-left" src={image} alt="Left crop" style={{ height:120, objectPosition:'left center' }} /><CardContent>Cover / left.</CardContent></Card></div>
        <div className="panel narrow"><h2>Fixed center crop</h2><Card><CardMedia id="crop-center" src={image} alt="Center crop" style={{ height:120, objectPosition:'center' }} /><CardContent>Cover / center.</CardContent></Card></div>
      </div></section>
      <section className="section" aria-label="Native states"><h2>Native loading and attributes</h2><div className="grid" id="native-states">
        <div className="panel"><div className="label">CardMedia width400 height200</div><Card id="reserved-card"><CardMedia id="reserved" ref={ref('reserved')} src={source} alt={longAlt} width={400} height={200} loading="eager" decoding="async" onLoad={log('load')} onError={log('error')} /><CardContent id="reserved-content">Reserved source state.</CardContent></Card></div>
        <div className="panel"><div className="label">Bare img, equivalent presentation</div><div id="native-reserved-card"><img id="native-reserved" className="native-like" src={source} alt={longAlt} width={400} height={200} loading="eager" decoding="async" onLoad={log('load')} onError={log('error')} /><p>Native reserved state.</p></div></div>
        <div className="panel narrow"><div className="label">srcSet / sizes</div><Card><CardMedia id="srcset" src={portrait} srcSet={`${image} 400w, ${portrait} 200w`} sizes="160px" alt="Responsive candidate" loading="lazy" onLoad={log('load')} /></Card></div>
      </div></section>
      <section className="section" aria-label="Hidden comparison"><h2>Native hidden comparison</h2><div className="grid" id="hidden-comparison">
        <div className="hidden-box"><p>CardMedia hidden={String(hidden)}</p><CardMedia id="hidden-library" src={image} alt="Hidden library image" hidden={hidden} /><p id="hidden-library-after">Following content</p></div>
        <div className="hidden-box"><p>Bare img hidden={String(hidden)}</p><img id="hidden-native" src={image} width="240" height="120" alt="Hidden bare image" hidden={hidden} /><p id="hidden-native-after">Following content</p></div>
        <div className="hidden-box"><p>Bare img with matching display CSS</p><img id="hidden-native-styled" className="native-like" src={image} alt="Hidden styled control" hidden={hidden} /><p>Author display control</p></div>
      </div></section>
      <section className="section" aria-label="Input and names"><h2>Passive image, caller events, decorative action</h2><div className="input-row">
        <input id="before-passive" aria-label="Before passive image" /><CardMedia id="passive" src={image} alt="Passive image" /><input id="after-passive" aria-label="After passive image" />
        <CardMedia id="opt-in" src={image} alt="Caller focusable image" tabIndex={0} onClick={log('click')} onFocus={log('focus')} /><input id="after-opt-in" aria-label="After caller focusable image" />
      </div><Card style={{ width:220, marginTop:20 }}><CardActionArea id="decorative-action" onClick={log('action')}><CardMedia id="decorative" src={image} alt="" /><CardContent>Open destination</CardContent></CardActionArea></Card></section>
      <section className="section" aria-label="Constraints and motion"><h2>Constrained parent / caller-owned resize</h2><div className="grid" id="constraints">
        <div id="motion-parent" className={`motion-parent ${compact ? 'compact' : ''}`}><Card id="motion-card"><CardMedia id="motion-media" src={image} alt="Resizing image" style={{ height:100 }} /><CardContent id="motion-content">Coupled content.</CardContent></Card></div>
        <div className="clip-parent"><Card id="clip-card"><CardMedia id="clip-media" src={image} alt="Clipped-ancestor image" /><CardContent>Constrained hidden parent.</CardContent></Card></div>
        <div className="scroll-parent" role="region" aria-label="Scrollable portrait image" tabIndex={0}><Card><CardMedia id="scroll-media" src={portrait} alt="Tall image in scrolling parent" /><CardContent>Content in parent scroll flow.</CardContent></Card></div>
        <ThemeProvider colorScheme="dark" dir="rtl" className="enlarged" id="dark-rtl"><Card><CardMedia id="dark-media" src={image} alt="بحيرة جبلية عند الغروب" /><CardContent><h3>رحلة طويلة إلى البحيرة الجبلية</h3><p>نص كبير يلتف داخل البطاقة</p></CardContent></Card></ThemeProvider>
      </div></section>
      <section className="section" aria-label="Lazy image"><h2>Lazy image after content</h2><div className="panel"><Card><CardMedia id="lazy" src={image} alt="Lazy native image" loading="lazy" decoding="async" onLoad={log('load')} /></Card></div></section>
      <Dialog open={dialog} onClose={() => setDialog(false)}><DialogTitle>Media composition</DialogTitle><DialogContent><Card style={{ width:240, maxWidth:'100%' }} id="dialog-card"><CardMedia id="dialog-media" src={image} alt="Image inside dialog" /><CardContent>Native image in overlay.</CardContent></Card><Popover trigger={<button id="open-popover">Open nested media</button>} aria-label="Nested media"><Card style={{ width:160 }} id="popover-card"><CardMedia id="popover-media" src={portrait} alt="Image inside nested popover" /><CardContent>Nested native image.</CardContent></Card></Popover><button id="close-dialog" onClick={() => setDialog(false)}>Close media dialog</button></DialogContent></Dialog>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
