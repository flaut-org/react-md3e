import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ExtendedFab, ThemeProvider, Dialog, DialogTitle, DialogContent, DialogActions, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import schemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const icon = <svg viewBox="0 0 24 24" data-qa-glyph="" aria-label="Decorative edit"><path d="m3 17 14-14 4 4L7 21H3zm12-12 4 4" /></svg>;
const sizes = ['small', 'medium', 'large'] as const;
const colors = ['primaryContainer', 'secondaryContainer', 'tertiaryContainer', 'primary', 'secondary', 'tertiary', 'surface'] as const;
const params = new URLSearchParams(location.search);
const scheme = params.get('scheme') === 'standard' ? 'standard' : 'expressive';
const colorScheme = params.get('mode') === 'dark' ? 'dark' : 'light';
const theme = { ...themes.material, ...schemes[scheme], cssVariables: { ...themes.material.cssVariables, ...schemes[scheme].cssVariables } };
document.documentElement.dir = params.get('dir') === 'rtl' ? 'rtl' : 'ltr';
document.documentElement.style.fontSize = params.get('font') === '200' ? '32px' : '16px';
const style = document.createElement('style');
style.textContent = `* { box-sizing: border-box; } body { margin: 0; font: 16px Roboto, sans-serif; } main { padding: 24px; min-height: 100vh; background: light-dark(#fffbfe,#141218); color: light-dark(#1d1b20,#e6e0e9); } h1 { font-size: 24px; } h2 { font-size: 20px; } section { padding-block: 16px; border-bottom: 1px solid #8886; } .row { display:flex; flex-wrap:wrap; align-items:center; gap:24px; padding:12px; } .motion-parent { width:min(700px,100%); height:120px; padding:10px; border:1px dashed #999; overflow:visible; } .protected { height:24px; background:#8882; } .controls { display:flex; flex-wrap:wrap; gap:12px; margin-block:12px; } .controls button { min-height:32px; } .boundary { width:180px; border:1px dashed #888; padding:8px; margin-block:16px; } .scroll { width:280px; height:130px; overflow:auto; transform:translateZ(0); border:1px solid #888; padding:12px; } .scroll-content { height:240px; } #event-log { white-space:pre-wrap; overflow-wrap:anywhere; font:12px monospace; }`;
document.head.append(style);

function App() {
  const [extended, setExtended] = useState(true);
  const [events, setEvents] = useState<string[]>([]);
  const [disabled, setDisabled] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const nativeRef = useRef<HTMLButtonElement>(null);
  const log = (event: string) => setEvents((value) => [...value, event]);

  return <ThemeProvider theme={theme} colorScheme={colorScheme}><main data-harness-version="2" data-extended={String(extended)} data-ref-valid={String(nativeRef.current?.id === 'native-default')}>
    <h1>ExtendedFab independent built-package consumer</h1>
    <div className="controls"><button id="toggle" onClick={() => setExtended((value) => !value)}>Toggle expanded state</button><button id="toggle-preserve-focus" onMouseDown={(event) => event.preventDefault()} onClick={() => setExtended((value) => !value)}>Toggle without moving focus</button><button id="disable" onClick={() => setDisabled((value) => !value)}>Toggle unavailable</button><button id="clear" onClick={() => setEvents([])}>Clear event log</button><button id="focus-native" onClick={() => nativeRef.current?.focus()}>Focus native action</button></div>
    <section id="motion-section"><h2>Controlled motion and size geometry</h2>{sizes.map((size) => <div key={size}><p>{size}</p><div id={`parent-${size}`} className="motion-parent"><ExtendedFab id={`motion-${size}`} size={size} startIcon={icon} extended={extended} onClick={() => log(`motion-${size}`)}>Compose</ExtendedFab></div><div id={`protected-${size}`} className="protected">Protected separate row</div></div>)}</section>
    <section id="static-matrix"><h2>Text only and short names</h2><div className="row">{sizes.map((size) => <ExtendedFab key={size} size={size} id={`text-${size}`}>A</ExtendedFab>)}{sizes.map((size) => <ExtendedFab key={size} size={size} startIcon={<span data-qa-text-icon="">+</span>} id={`texticon-${size}`} extended={extended}>Create</ExtendedFab>)}</div></section>
    <section id="colors"><h2>Color roles</h2><div className="row">{colors.map((color) => <ExtendedFab key={color} id={`color-${color}`} color={color} startIcon={icon}>{color}</ExtendedFab>)}<ExtendedFab id="lowered" lowered startIcon={icon}>Lowered</ExtendedFab><ExtendedFab id="static-disabled" disabled startIcon={icon}>Disabled</ExtendedFab><ExtendedFab id="no-ripple" disableRipple startIcon={icon}>No ripple</ExtendedFab></div></section>
    <section id="native"><h2>Native forms, links and accessible names</h2><form onSubmit={(event) => { event.preventDefault(); log(`submit:${(event.nativeEvent.submitter as HTMLButtonElement)?.value}`); }}><div className="row"><ExtendedFab id="native-default" ref={nativeRef} startIcon={icon} disabled={disabled} onClick={() => log('default-click')}>Native action</ExtendedFab><ExtendedFab id="native-submit" type="submit" name="act" value="save" startIcon={icon} disabled={disabled} onClick={() => log('submit-click')}>Save</ExtendedFab><ExtendedFab id="native-disabled" disabled startIcon={icon} onClick={() => log('DISABLED')}>Unavailable</ExtendedFab><ExtendedFab id="native-link" href="#destination" target="_self" rel="nofollow" startIcon={icon} onClick={(event) => { event.preventDefault(); log('link-click'); }}>Open destination</ExtendedFab><ExtendedFab id="disabled-link" href="#invalid" disabled startIcon={icon} onClick={() => log('DISABLED-LINK')}>Disabled destination</ExtendedFab></div></form><span id="complex-name">Create document</span><div className="row"><ExtendedFab id="complex-aria" extended={extended} startIcon={icon} aria-label="Create explicit document"><strong>Document</strong></ExtendedFab><ExtendedFab id="complex-labelledby" extended={extended} startIcon={icon} aria-labelledby="complex-name"><strong>Create document</strong></ExtendedFab></div><pre id="event-log">{events.join('\n')}</pre></section>
    <section id="boundary"><h2>Boundary layouts and localization</h2><div className="boundary" id="narrow-parent"><ExtendedFab id="narrow" startIcon={icon} extended={extended}>Compose</ExtendedFab></div><div className="boundary" id="long-parent"><ExtendedFab id="long" startIcon={icon} extended={extended}>Reisedokument erstellen</ExtendedFab></div><div className="scroll" id="scroll-parent"><div className="scroll-content"><ExtendedFab id="scroll-action" startIcon={icon} extended={extended} onClick={() => log('scroll-action')}>Create</ExtendedFab></div></div></section>
    <section id="overlay"><h2>Nested overlay composition</h2><ExtendedFab id="dialog-trigger" ref={trigger} startIcon={icon} onClick={() => setOpen(true)}>Open task</ExtendedFab><Dialog open={open} onClose={() => setOpen(false)} finalFocus={trigger}><DialogTitle>Compose a document</DialogTitle><DialogContent><Popover aria-label="Document options" trigger={<ExtendedFab id="popover-trigger" startIcon={icon}>More options</ExtendedFab>}><ExtendedFab id="nested-action" startIcon={icon} onClick={() => log('nested-action')}>Create inside</ExtendedFab></Popover></DialogContent><DialogActions><button id="close-dialog" onClick={() => setOpen(false)}>Close task</button></DialogActions></Dialog></section><p id="destination">Destination marker</p>
  </main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
