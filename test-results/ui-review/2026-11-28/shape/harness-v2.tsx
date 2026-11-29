import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Shape, shapeVariants, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';

const illustration = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="180"><rect width="360" height="180" fill="#5b77ca"/><path d="M0 180L90 20L180 120L270 0L360 180" fill="#efc87c"/><circle cx="260" cy="45" r="24" fill="#fff"/></svg>')}`;
const css = `*{box-sizing:border-box}body{margin:0;font-family:Roboto,sans-serif}main{padding:16px;max-width:1120px;margin:auto}h1{font-size:22px;margin:0 0 10px}h2{font-size:17px;margin:12px 0}button{font:inherit;padding:7px 10px;margin:3px;border:1px solid #777;border-radius:8px}button:focus-visible{outline:3px solid #b00080;outline-offset:2px}.controls{display:flex;flex-wrap:wrap}.scene{display:flex;align-items:center;gap:16px;padding:10px;border:1px solid #888;min-height:144px;overflow:visible}.examples{display:flex;align-items:center;flex-wrap:wrap;gap:14px;padding:12px 0}.catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:8px}.cell{margin:0;border:1px solid #aaa;border-radius:6px;padding:8px;min-width:0}.pair{display:flex;gap:6px;justify-content:center}.cell figcaption{text-align:center;font-size:12px;margin-top:4px;overflow-wrap:anywhere}.limits{display:flex;gap:20px;align-items:center;flex-wrap:wrap}.clip-parent{width:96px;height:96px;overflow:hidden;transform:translateZ(0);border:1px solid #999}.scroll-parent{width:96px;height:96px;overflow:auto;border:1px solid #999}.responsive-parent{width:40vw;max-width:180px;min-width:48px}.responsive-shape{width:100%}.native{display:flex;gap:8px;min-height:84px;padding:5px;border:1px dashed #888}.bare-control{width:80px;height:80px;background:#ffdf8c}.legend{font-size:12px}output{display:block} @media(max-width:400px){main{padding:8px}.scene{gap:6px;flex-wrap:wrap}.catalog{grid-template-columns:repeat(2,minmax(0,1fr))}}`;

function App() {
  const [variant, setVariant] = useState<any>('circle');
  const [morph, setMorph] = useState(true); const [color, setColor] = useState<any>('primaryContainer');
  const [named, setNamed] = useState(true);
  const [scheme, setScheme] = useState<any>('light');
  const [brand, setBrand] = useState<any>('material');
  const [direction, setDirection] = useState<any>('ltr');
  const [events, setEvents] = useState(0);
  const [nativeEvents, setNativeEvents] = useState(0);
  const [dialog, setDialog] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const base = (themes as any)[brand];
  const motion = motionSchemes.expressive;
  const theme = {...base,...motion,cssVariables:{...base.cssVariables,...motion.cssVariables}};
  const change = () => { setEvents(n => n + 1);setVariant((v:any) => v === 'circle' ? 'heart' : 'circle'); };
  (window as any).qa = { setVariant, setMorph, setNamed, setScheme, setBrand, setDirection, setColor, ref, variants:shapeVariants };

  return <><style>{css}</style><ThemeProvider theme={theme} colorScheme={scheme} dir={direction} data-harness-version="shape-v2" id="scope"><main>
    <h1>Independent Shape audit</h1><div className="controls"><button id="before">Before</button><button id="change" onClick={change}>Change shape</button><button id="rapid" onClick={() => {setEvents(n=>n+1);setVariant('heart');setTimeout(()=>setVariant('pixelTriangle'),70);setTimeout(()=>setVariant('flower'),140);}}>Rapid retarget</button><button id="mode" onClick={()=>setMorph(v=>!v)}>Morph {String(morph)}</button><button id="open-dialog" onClick={()=>setDialog(true)}>Open nested overlay</button><button id="after">After</button></div>
    <output id="events" aria-live="polite">Changes {events}; native {nativeEvents}</output>
    <section aria-label="Motion scene"><h2>Masked live illustration</h2><div className="scene" id="scene"><Shape ref={ref} id="live-shape" variant={variant} morph={morph} color={color} size="large" aria-label={named ? 'Mountain journey' : undefined} title="Native title" data-forwarded="yes" onClick={()=>setNativeEvents(n=>n+1)}><img id="live-image" src={illustration} alt=""/></Shape><div id="neighbor">Independent sibling<br/>keeps its position</div><Shape id="icon-shape" variant="flower" size="large" color="tertiaryContainer" aria-labelledby="icon-label"><svg viewBox="0 0 24 24" focusable="false"><path d="m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/></svg></Shape><span id="icon-label">Favorite journey</span></div></section>
    <section aria-label="Sizes and native controls"><h2>Sizes, native props, boundaries</h2><div className="examples"><Shape id="default-shape"/><Shape id="size-small" size="small"/><Shape id="size-large" size="large"/><Shape id="custom-small" variant="pixelTriangle" style={{width:24,height:24}}/><Shape id="custom-wide" variant="heart" style={{width:160,height:80}}/><Shape id="decorative-shape" variant="clover4Leaf"/></div><div className="native"><Shape id="hidden-shape" hidden aria-label="Hidden meaningful illustration"/><div id="hidden-control" className="bare-control" hidden/><Shape id="inert-shape" inert variant="heart" aria-label="Inert illustration"/><div id="inert-control" className="bare-control" inert/></div><div className="limits"><div className="clip-parent" id="clip-parent"><Shape id="clipped-shape" size="large" variant="boom"/></div><div className="scroll-parent"><Shape id="scroll-shape" size="large" variant="heart"/></div><div className="responsive-parent" id="responsive-parent"><Shape id="responsive-shape" className="responsive-shape" variant="flower"/></div></div></section>
    <section aria-label="Catalog"><h2>Catalog — morph endpoint / exact static</h2><p className="legend">Every pair uses the same variant; the right sample selects the static mask.</p><div className="catalog" id="catalog">{shapeVariants.map(v=><figure className="cell" key={v}><div className="pair"><Shape data-catalog="morph" data-name={v} variant={v} style={{width:54,height:54}}/><Shape data-catalog="static" data-name={v} variant={v} morph={false} style={{width:54,height:54}}/></div><figcaption>{v}</figcaption></figure>)}</div></section>
    <Dialog open={dialog} onClose={()=>setDialog(false)} aria-labelledby="dialog-title"><DialogTitle id="dialog-title">Shape overlay integration</DialogTitle><DialogContent><Shape id="dialog-shape" variant="puffy" aria-label="Cloud illustration"/><Popover aria-label="Nested shape illustration" trigger={<button id="nested-trigger">Open nested shape</button>}><Shape id="popover-shape" variant="heart" aria-label="Favorite place"/></Popover><button id="close-dialog" onClick={()=>setDialog(false)}>Close</button></DialogContent></Dialog>
  </main></ThemeProvider></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
