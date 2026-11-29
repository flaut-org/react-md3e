import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs, TabList, Tab, TabPanel } from '@flaut-travel/react-md3e/tabs';
import { ThemeProvider, Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const events: unknown[] = [];
Object.assign(window, { qaEvents: events, qaListRef: false });

function App() {
  const scenario = params.get('scenario') || 'manual';
  const scrollable = scenario === 'scroll';
  const [direction, setDirection] = useState(params.get('dir') || 'ltr');
  const [hidden, setHidden] = useState(scenario === 'hidden');
  const [open, setOpen] = useState(false);
  const count = scenario === 'empty' ? 0 : scrollable ? 8 : 3;
  const brand = params.get('brand') || 'material';
  const motionScheme = params.get('motion') || 'expressive';
  const theme = { ...themes[brand], ...motionSchemes[motionScheme], cssVariables: { ...themes[brand].cssVariables, ...motionSchemes[motionScheme].cssVariables } };
  const width = Number(params.get('width') || (scrollable ? 260 : 720));
  const fontStyle = params.has('large') ? { '--md-sys-typescale-title-small-size': '28px', '--md-sys-typescale-title-small-line-height': '40px' } : {};
  const label = (i: number) => scrollable ? `${direction === 'rtl' ? 'יעד בינלאומי' : 'International destination'} ${i + 1}` : ['Flights', 'Hotels', 'Car hire'][i];
  const row = (prefix = 'main') => <Tabs defaultValue={0} variant={params.get('variant') === 'secondary' ? 'secondary' : 'primary'} id={`${prefix}-tabs`} onChange={(event, next) => events.push({ type: 'change', next, event: event.type, time: performance.now() })}>
    <TabList
      id={`${prefix}-list`}
      aria-label={`${prefix} destinations`}
      aria-describedby="row-hint"
      className="consumer-row"
      title="Public div forwarding"
      data-consumer="forwarded"
      hidden={prefix === 'main' && hidden}
      ref={(node) => { if (prefix === 'main') Object.assign(window, { qaListRef: node instanceof HTMLDivElement }); }}
      scrollable={scrollable}
      selectionFollowsFocus={params.get('auto') === '1'}
      loopFocus={params.get('loop') !== '0'}
      onFocusCapture={(event) => events.push({ type: 'focus', id: event.target.id, time: performance.now() })}
      onKeyDownCapture={(event) => events.push({ type: 'key', key: event.key, id: event.target.id, time: performance.now() })}
    >
      {Array.from({ length: count }, (_, i) => <Tab
        key={i}
        value={i}
        id={`${prefix}-tab-${i}`}
        disabled={scenario === 'disabled' || (params.get('disabled') === '1' && i === 1)}
        icon={scenario === 'stack' ? <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h18v18H3z" fill="currentColor" /></svg> : undefined}
      >{label(i)}</Tab>)}
    </TabList>
    {Array.from({ length: count }, (_, i) => <TabPanel value={i} key={i} id={`${prefix}-panel-${i}`}>
      <p>Destination {i + 1} content</p>
      <input id={`${prefix}-panel-input-${i}`} aria-label={`Destination ${i + 1} search`} />
      {scenario === 'nested' && prefix === 'main' && i === 0 && row('nested')}
    </TabPanel>)}
  </Tabs>;

  return <ThemeProvider theme={theme} colorScheme={params.get('color') === 'dark' ? 'dark' : 'light'} style={fontStyle}>
    <main data-harness-version="tab-list-v1" dir={direction}>
      <h1>TabList independent QA</h1>
      <p id="row-hint">Choose a destination.</p>
      <input id="before" aria-label="Before tablist" />
      <div id="outer" style={{ overflow: params.has('constrained') ? 'auto' : 'visible', width: '100%', maxWidth: '100%', height: params.has('constrained') ? 240 : undefined, transform: params.has('constrained') ? 'translateX(0)' : undefined }}>
        <div id="boundary" style={{ width: `min(100%, ${width}px)`, overflow: params.has('constrained') ? 'hidden' : undefined }}>
          {row()}
        </div>
      </div>
      <input id="after" aria-label="After tablist" />
      {scenario === 'hidden' && <div id="native-control" hidden={hidden}><button type="button" id="native-control-button">Native div button</button></div>}
      <div><button id="toggle-hidden" type="button" onClick={() => setHidden(!hidden)}>Toggle hidden</button>
      <button id="toggle-direction" type="button" onClick={() => setDirection(direction === 'rtl' ? 'ltr' : 'rtl')}>Toggle direction</button>
      <button id="open-dialog" type="button" onClick={() => setOpen(true)}>Open dialog</button></div>
      <button id="native-button" type="button">Native keyboard control</button>
      <input id="native-after" aria-label="After native control" />
      <div id="forced-auto" style={{ color: 'red', background: 'yellow', forcedColorAdjust: 'auto' }}>Forced auto control</div>
      <div id="forced-none" style={{ color: 'red', background: 'yellow', forcedColorAdjust: 'none' }}>Forced none control</div>
      <Dialog open={open} onClose={() => setOpen(false)} role="dialog">
        <DialogTitle>TabList dialog integration</DialogTitle>
        <DialogContent><div style={{ width: 'min(100%, 360px)' }}>{row('dialog')}</div><button type="button" id="close-dialog" onClick={() => setOpen(false)}>Close dialog</button></DialogContent>
      </Dialog>
    </main>
  </ThemeProvider>;
}

const style = document.createElement('style');
style.textContent = 'body{margin:0;font-family:Roboto,sans-serif;}main{padding:16px;min-height:620px;box-sizing:border-box;}h1{font-size:22px;margin:0 0 10px;}p{margin:8px 0;}input{max-width:100%;box-sizing:border-box;margin:8px 0;}button{font-family:inherit;}#before,#after{display:block;}';
document.head.append(style);
createRoot(document.getElementById('root')!).render(<App />);
