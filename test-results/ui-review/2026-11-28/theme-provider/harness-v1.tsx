import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, Button, Popover, PopoverClose, Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from './themes.json';
import './class-theme.css';
import './harness.css';

const logs = [];
const qa = window.qa = { logs, ref: null };

function Probe({ id, title }) {
  return <div id={id} className="probe">
    <strong>{title}</strong>
    <div className="primary">Primary + on-primary</div>
    <div className="token-shape">Shape, type and color tokens</div>
    <p className="prose">A theme scope keeps readable text and useful controls together. Long content wraps naturally when the available space becomes narrow.</p>
  </div>;
}

function Harness() {
  const [theme, setTheme] = useState('a');
  const [mode, setMode] = useState('system');
  const [direction, setDirection] = useState('ltr');
  const [dialog, setDialog] = useState(false);
  const [count, setCount] = useState(0);
  qa.setMode = setMode;
  qa.setTheme = setTheme;
  qa.setDirection = setDirection;

  return <main data-harness-version="theme-provider-v1">
    <h1>ThemeProvider independent QA</h1>
    <div className="controls">
      <label>Theme <select id="theme-select" value={theme} onChange={(e) => setTheme(e.target.value)}><option value="a">Forest standard</option><option value="b">Berry expressive</option><option value="none">Default</option></select></label>
      <label>Scheme <select id="mode-select" value={mode} onChange={(e) => setMode(e.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
      <label>Direction <select id="direction-select" value={direction} onChange={(e) => setDirection(e.target.value)}><option value="ltr">LTR</option><option value="rtl">RTL</option></select></label>
    </div>
    <div id="flow-parent" className="flow-parent">
      <ThemeProvider id="scope" ref={(node) => { qa.ref = node; }} className="caller-class" theme={theme === 'none' ? undefined : themes[theme]} colorScheme={mode} dir={direction} lang={direction === 'rtl' ? 'ar' : 'en'} title="Caller title" role="region" aria-label="Theme sample" data-caller="forwarded" style={{ outlineOffset: '3px' }} onClick={(event) => logs.push({ type: 'scope-click', target: event.target.id })}>
        <div id="geometry-child">Stable color-only geometry</div>
        <Probe id="main-probe" title="Current outer theme" />
        <div className="controls">
          <Button id="child-button" onClick={() => { logs.push({ type: 'child-click' }); setCount((value) => value + 1); }}>Child action</Button>
          <button id="native-child" onClick={() => logs.push({ type: 'native-click' })}>Native child</button>
          <output id="child-count" aria-live="polite">{count}</output>
        </div>
        <ThemeProvider id="nested-default" colorScheme="light"><Probe id="nested-default-probe" title="Nested default reset / light" /></ThemeProvider>
        <ThemeProvider id="nested-custom" theme={themes.b} colorScheme="dark"><Probe id="nested-custom-probe" title="Nested Berry / dark" /></ThemeProvider>
        <div className="controls">
          <Popover aria-label="Inherited theme popover" trigger={<button id="open-popover">Open inherited popover</button>}><Probe id="popover-probe" title="Default portal theme" /><PopoverClose id="popover-close">Close inherited</PopoverClose></Popover>
          <Popover aria-label="External theme popover" container={() => document.getElementById('external-host')} trigger={<button id="open-external">Open external popover</button>}><Probe id="external-probe" title="External host theme" /><PopoverClose>Close external</PopoverClose></Popover>
          <button id="open-dialog" onClick={() => setDialog(true)}>Open nested dialog</button>
        </div>
        <Dialog open={dialog} onClose={() => setDialog(false)} aria-labelledby="dialog-title" data-testid="theme-dialog">
          <DialogTitle id="dialog-title">Theme integration</DialogTitle>
          <DialogContent><Probe id="dialog-probe" title="Dialog portal theme" /><Popover aria-label="Nested inherited popover" trigger={<button id="open-nested-popover">Open nested popover</button>}><Probe id="nested-popover-probe" title="Popover inside dialog" /><PopoverClose>Close nested popover</PopoverClose></Popover><button id="close-dialog" onClick={() => setDialog(false)}>Close dialog</button></DialogContent>
        </Dialog>
      </ThemeProvider>
    </div>
    <div className="peer-grid">
      <ThemeProvider id="peer-default" colorScheme="light"><Probe id="peer-probe" title="Independent default / light" /></ThemeProvider>
      <ThemeProvider id="sheet-scope" className="sheet-theme" colorScheme="light"><Probe id="sheet-probe" title="Class CSS Berry / light" /></ThemeProvider>
      <ThemeProvider id="external-host" colorScheme="dark"><p>Explicit external default / dark portal host</p></ThemeProvider>
    </div>
  </main>;
}

createRoot(document.getElementById('app')).render(<Harness />);
