import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Toolbar, ToolbarOverflow, Button, IconButton, MenuItem, MenuCheckboxItem, ThemeProvider, Dialog, DialogTitle, DialogContent, Menu } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const initial = { width: Number(params.get('width') || 300), vertical: params.get('vertical') === '1', rtl: params.get('rtl') === '1', dark: params.get('dark') === '1', large: params.get('large') === '1', hidden: params.get('hidden') === '1', never: params.get('never') === '1', clip: params.get('clip') === '1', primary: params.get('primary') === '1', brand: params.get('brand') || 'material', motion: params.get('motion') || 'expressive', natural: params.get('natural') === '1', extra: true, long: false };
const css = document.createElement('style');
css.textContent = 'html,body{margin:0;min-height:100%;font-family:Roboto,sans-serif}body{padding:16px;box-sizing:border-box}#controls{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px}#stage{position:relative;border:1px dashed gray;box-sizing:border-box;min-height:120px;max-width:100%}#scroller{overflow:auto;max-width:100%}#state{display:block;overflow-wrap:anywhere}#event-log{white-space:pre-wrap;font:13px monospace}input.sentinel{display:block;margin:14px 0}h1{font-size:22px}.clip{overflow:hidden;transform:translateZ(0)}';
document.head.appendChild(css);

function App() {
  const [config, setConfig] = useState(initial);
  const [selected, setSelected] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [dialog, setDialog] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const emit = (value: string) => setEvents((previous) => [...previous, value]);
  useEffect(() => {
    (window as any).qa = { set: (next: any) => setConfig((previous) => ({ ...previous, ...next })), clear: () => setEvents([]), state: () => ({ config, selected, expanded, dialog, events, refTag: ref.current?.tagName }), openDialog: () => setDialog(true) };
  }, [config, selected, expanded, dialog, events]);
  const names = config.never ? ['Pin', 'Alpha', 'Beta'] : ['Pin', 'Alpha', 'Beta', 'Gamma', ...(config.extra ? ['Delta'] : []), 'Unavailable', 'Marks'];
  const actions = names.map((name) => ({
    id: name,
    priority: name === 'Alpha' ? 10 : name === 'Beta' ? 10 : name === 'Gamma' ? 1 : 0,
    overflow: config.never || name === 'Pin' ? 'never' as const : name === 'Delta' ? 'always' as const : 'auto' as const,
    control: <Button data-command={name} style={{ width: config.natural ? undefined : config.long && name === 'Alpha' ? 250 : 80, fontSize: config.large ? 28 : undefined }} variant={name === 'Marks' ? 'tonal' : 'text'} selected={name === 'Marks' ? selected : undefined} disabled={name === 'Unavailable'} onClick={() => { emit(name); if (name === 'Marks') setSelected((value) => !value); }}>{config.long && name === 'Alpha' ? 'Sehr lange Aktionsbezeichnung' : name}</Button>,
    menuItem: name === 'Marks' ? <MenuCheckboxItem checked={selected} onChange={(_, checked) => { emit('Marks'); setSelected(checked); }}>Marks</MenuCheckboxItem> : <MenuItem disabled={name === 'Unavailable'} onClick={() => emit(name)}>{name}</MenuItem>,
  }));
  const brandTheme = (themes as any)[config.brand] || themes.material;
  const theme = useMemo(() => { const motion = (motions as any)[config.motion] || motions.expressive; const vars = { ...brandTheme.cssVariables, ...motion.cssVariables }; if(config.large) { for (const key of Object.keys(vars)) { if (/typescale.*(?:size|line-height)$/.test(key)) { vars[key] = `${parseFloat(vars[key]) * 2}px`; } } } return { ...brandTheme, ...motion, cssVariables: vars }; }, [brandTheme, config.motion, config.large]);
  const content = <div id="stage" className={config.clip ? 'clip' : ''} style={{ width: config.vertical ? 180 : config.width, height: config.vertical ? config.width : undefined, marginTop: 80 }}>
    <Toolbar variant="floating" orientation={config.vertical ? 'vertical' : 'horizontal'} aria-label="Audit commands" color="vibrant" expanded={expanded} onExpandedChange={setExpanded} primaryAction={config.primary ? <IconButton aria-label="Toggle panel" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>+</IconButton> : undefined}>
      <ToolbarOverflow id="overflow" ref={ref} data-native="forwarded" hidden={config.hidden} label="More commands" style={config.vertical ? { maxHeight: config.width - 48 } : undefined} actions={actions} onClick={() => emit('outer-click')} />
    </Toolbar>
  </div>;
  return <ThemeProvider theme={theme} colorScheme={config.dark ? 'dark' : 'light'} dir={config.rtl ? 'rtl' : 'ltr'} style={{ minHeight: 'calc(100vh - 32px)', padding: 12, boxSizing: 'border-box' }}>
    <main data-harness-version="toolbar-overflow-v3" data-width={config.width} data-orientation={config.vertical ? 'vertical' : 'horizontal'}>
      <h1>ToolbarOverflow independent QA</h1>
      <div id="controls"><button onClick={() => setConfig((value) => ({ ...value, width: value.width === 300 ? 640 : 300 }))}>Resize parent</button><button onClick={() => setConfig((value) => ({ ...value, extra: !value.extra }))}>Remove Delta</button><button onClick={() => setConfig((value) => ({ ...value, long: !value.long }))}>Change label</button><button onClick={() => setDialog(true)}>Open Dialog</button><button onClick={() => setExpanded((value) => !value)}>Toggle expanded</button><button id="bare-button">Bare native</button></div>
      <input className="sentinel" id="before" aria-label="Before toolbar" />
      <div id="scroller">{content}</div>
      <input className="sentinel" id="after" aria-label="After toolbar" />
      <div hidden id="native-hidden"><button onClick={() => emit("native-hidden-click")}>Native hidden action</button></div><div id="menu-control"><Menu modal={false} trigger={<button>Bare Menu trigger</button>}><MenuItem onClick={() => emit("bare-menu-action")}>Bare Menu action</MenuItem></Menu></div>
      <output id="state">{JSON.stringify({ selected, expanded, config })}</output>
      <pre id="event-log">{events.join('\n')}</pre>
      <Dialog open={dialog} onClose={() => setDialog(false)} role="dialog"><DialogTitle>Nested commands</DialogTitle><DialogContent><div style={{ overflow: 'hidden', transform: 'translateZ(0)', width: 220, height: 150 }}><Toolbar variant="floating" aria-label="Nested toolbar"><ToolbarOverflow label="Nested more" actions={actions} /></Toolbar></div><button onClick={() => setDialog(false)}>Close Dialog</button></DialogContent></Dialog>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('app')!).render(<App />);
