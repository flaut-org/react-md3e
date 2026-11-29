import React from 'react';
import { createRoot } from 'react-dom/client';
import { Avatar, List, ListItem, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const mode = new URLSearchParams(location.search).get('mode') || 'baseline';
document.documentElement.style.fontSize = mode === 'root200' ? '200%' : '100%';
const glyph = () => <span data-glyph>AB</span>;
function App() {
 return <ThemeProvider colorScheme="light" data-harness-version="avatar-enlargement-v1" data-mode={mode}>
  <style>{`body{margin:0;font-family:Roboto,sans-serif;font-size:16px}main{padding:20px;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface)}h1{font:500 22px Roboto;margin:0 0 8px}h2{font:500 16px Roboto;margin:0 0 12px}.meta{font:12px/18px Roboto;margin-bottom:14px}.scope{font-size:${mode === 'wrapper200' ? '200%' : '100%'}}.matrix{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.card{padding:12px;border:1px solid #aaa;border-radius:8px;min-width:0}.caption{font:12px/18px Roboto;margin:0 0 6px}.sample{min-height:76px;margin-bottom:12px;border-bottom:1px dotted #999;padding-bottom:8px}.rem-type{font-family:Roboto,sans-serif;font-size:1rem;line-height:1.5rem;font-weight:500;letter-spacing:.0125rem}.native-frame{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;overflow:hidden;border-radius:9999px;background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container)}.fixed-type{font-family:Roboto,sans-serif;font-size:16px;line-height:24px;font-weight:500;letter-spacing:.2px}.inherited{font-size:inherit;line-height:1.5;font-weight:500}svg{vertical-align:middle}.graphic-image{width:100%;height:100%;display:block}`}</style>
  <main><h1>Avatar: matched enlargement controls</h1><div className="meta">Mode: {mode}. AB is an ordinary two-letter fallback; all component/native controls use local Roboto500. Sizes remain the accepted pixel values. Native masks are discriminating controls, not a proposed fix.</div>
  <div className="scope" id="enlargement-scope"><div className="matrix">{[['small',32],['medium',40],['large',56]].map(([size,px])=><section className="card" key={size}><h2>{size} / {px}px</h2>
   <div className="sample"><div className="caption">Standalone Avatar</div><Avatar data-case="standalone" data-size-control={size} size={size} alt={`Alex Brown ${size}`}>{glyph()}</Avatar></div>
   <div className="sample"><div className="caption">Inside ListItem (default40px slot)</div><List><ListItem primary="Alex Brown" leading={<Avatar data-case="listitem" data-size-control={size} size={size}>{glyph()}</Avatar>} leadingKind="avatar" /></List></div>
   <div className="sample"><div className="caption">Bare unbounded rem text</div><span data-case="unbounded-rem" data-size-control={size} className="rem-type">{glyph()}</span></div>
   <div className="sample"><div className="caption">Bare matched fixed mask + rem text</div><span data-case="native-rem-mask" data-size-control={size} className="native-frame rem-type" style={{width:px,height:px}}>{glyph()}</span></div>
   <div className="sample"><div className="caption">Fixed16px graphic text control</div><span data-case="native-fixed-graphic" data-size-control={size} className="native-frame fixed-type" style={{width:px,height:px}} role="img" aria-label="Alex Brown graphic">{glyph()}</span></div>
   <div className="sample"><div className="caption">Native SVG graphic control (40-unit viewBox)</div><svg data-case="svg-graphic" data-size-control={size} width={px} height={px} viewBox="0 0 40 40" role="img" aria-label="Alex Brown SVG"><circle cx="20" cy="20" r="20" fill="#d4c3fd"/><text x="20" y="25.5" textAnchor="middle" fontFamily="Roboto" fontWeight="500" fontSize="16" fill="#493c6c">AB</text></svg></div>
   <div className="sample"><div className="caption">Inherited native text (wrapper sentinel)</div><span data-case="inherited-native" data-size-control={size} className="inherited">{glyph()}</span></div>
  </section>)}</div></div>
  </main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
