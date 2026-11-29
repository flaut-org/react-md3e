import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Chip, ChipSet, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import { ChipSet as SubpathChipSet } from '@flaut-travel/react-md3e/chip';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const q = new URLSearchParams(location.search);
const scenario = q.get('case') || 'standard';
const log = (type: string, value?: unknown) => {
  (window as any).__events.push({ type, value, time: performance.now() });
};
(window as any).__events = [];
const brand = q.get('brand') === 'forest' ? themes.forest : themes.material;
const motion = q.get('motion') === 'standard' ? motionSchemes.standard : motionSchemes.expressive;
const theme = { ...brand, ...motion, cssVariables: { ...brand.cssVariables, ...motion.cssVariables } };
const star = <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1Z" /></svg>;
const style = document.createElement('style');
style.textContent = `body {margin:0;font-family:Roboto,Arial,sans-serif;} main {padding:24px;box-sizing:border-box;min-height:100vh;} h1 {font-size:22px;margin:0 0 16px;} h2 {font-size:16px;} .parent {max-width:100%;width:600px;border:1px dashed #888;} .sentinel {margin:8px 0;display:block;width:140px;} #events {font:12px monospace;overflow-wrap:anywhere;} .native-check {background:ButtonFace;color:ButtonText;border:1px solid ButtonText;} [data-large='true'] [data-md3-chip] {font-size:28px;line-height:40px;} .overflow {overflow:hidden;max-height:140px;} .scroll {overflow:auto;max-height:150px;transform:translateZ(0);} .scroll > .spacer {height:50px;} .focus-native {margin-top:12px;} .native-none {forced-color-adjust:none;background:#cbeed8;color:#163e29;}`;
document.head.append(style);

function App() {
  const [liveDirection, setLiveDirection] = useState(q.get('inheritedDir') || 'ltr');
  const [disabled, setDisabled] = useState(q.has('disabled'));
  const [values, setValues] = useState(q.has('single') ? ['Only'] : ['First', 'Locked', 'Last']);
  const [dialog, setDialog] = useState(false);
  const [tick, setTick] = useState(0);
  const Set = q.has('subpath') ? SubpathChipSet : ChipSet;
  const orientation = q.get('orientation') === 'vertical' ? 'vertical' : 'horizontal';
  const rootProps = {
    id: 'set',
    'aria-label': q.has('labelledby') ? undefined : 'Audit chips',
    'aria-labelledby': q.has('labelledby') ? 'set-label' : undefined,
    'data-harness-prop': 'forwarded',
    disabled,
    orientation,
    loopFocus: !q.has('noLoop'),
    dir: q.get('dir') || undefined,
    onKeyDown: (event: React.KeyboardEvent) => log('root-key', event.key),
    ref: (node: HTMLDivElement | null) => { (window as any).__rootRef = node?.tagName; },
  };
  const remove = (event: React.SyntheticEvent<HTMLElement>, label: string) => {
    log('delete', label);
    if (q.has('veto')) { event.preventDefault(); return; }
    setValues((current) => current.filter((item) => item !== label));
  };
  const ordinary = <Set {...rootProps}>
    <Chip id="alpha-chip" data-testid="alpha-chip" kind="filter" label="Alpha" icon={star} shape="expressive" onClick={() => log('click', 'Alpha')} onSelectedChange={(_event, selected) => log('select', { label: 'Alpha', selected })} />
    <Chip id="beta-chip" kind="filter" label="Beta disabled" disabled />
    <Chip id="gamma-chip" kind="filter" label="Gamma" shape="expressive" onClick={() => log('click', 'Gamma')} onSelectedChange={(_event, selected) => log('select', { label: 'Gamma', selected })} />
    <Chip id="delta-chip" kind="assist" label="Delta" onClick={() => log('click', 'Delta')} />
  </Set>;
  let content: React.ReactNode = ordinary;
  if (scenario === 'removal') {
    content = <Set {...rootProps}>{values.map((label) => <Chip id={`chip-${label}`} key={label} kind="input" label={label} disabled={label === 'Locked'} defaultSelected={false} shape="expressive" onClick={() => log('click', label)} onDelete={(event) => remove(event, label)} />)}</Set>;
  } else if (scenario === 'layout') {
    content = <Set {...rootProps}>{['Nonstop', 'Carry-on', 'Refundable', 'Flexible dates', 'إضافة رحلة مباشرة طويلة للاختبار', 'Дуже довга локалізована назва маршруту'].map((label, index) => <Chip id={`layout-${index}`} key={label} kind="filter" label={label} style={{ maxWidth: 190 }} onClick={() => log('layout-click', index)} />)}</Set>;
  } else if (scenario === 'passive') {
    content = <Set {...rootProps}><Chip kind="input" label="Passive one" readOnly /><Chip kind="input" label="Passive two" readOnly /></Set>;
  } else if (scenario === 'hidden') {
    content = <><Set {...rootProps} hidden><Chip kind="assist" label="Hidden action" /></Set><div hidden id="native-hidden">Native hidden control</div></>;
  } else if (scenario === 'empty') {
    content = <Set {...rootProps} />;
  } else if (scenario === 'overlay') {
    content = <><button id="open-dialog" onClick={() => setDialog(true)}>Open dialog</button><Dialog open={dialog} onClose={(_event, reason) => { log('dialog-close', reason); setDialog(false); }} aria-labelledby="dialog-title"><DialogTitle id="dialog-title">Nested set integration</DialogTitle><DialogContent><Popover aria-label="Filter panel" trigger={<button id="open-popover">Open filters</button>}><div id="overlay-content">{q.has('nativeOverlay') ? <div id="native-overlay"><button id="native-first">Native first</button><button id="native-last">Native last</button></div> : ordinary}<button id="overlay-close" onClick={() => setDialog(false)}>Done</button></div></Popover></DialogContent></Dialog></>;
  }
  return <ThemeProvider theme={theme as any} colorScheme={q.get('scheme') === 'dark' ? 'dark' : 'light'}><main data-harness-version="chip-set-v3" dir={liveDirection} data-large={q.has('large')}>
    <h1>ChipSet independent QA</h1><h2 id="set-label">Flight filters</h2>
    <input id="before" className="sentinel" aria-label="Before set" defaultValue="Before set" />
    <div id="parent" className={`parent ${q.has('clip') ? 'overflow' : ''} ${q.has('scroll') ? 'scroll' : ''}`} style={{ width: Number(q.get('width') || 600) }}>{q.has('scroll') && <div className="spacer" />}{content}</div>
    <input id="after" className="sentinel" aria-label="After set" defaultValue="After set" />
    <button id="toggle-disabled" onClick={() => { setDisabled((current) => !current); log('toggle-disabled'); }}>Toggle disabled set</button>
    <button id="toggle-direction" onClick={() => setLiveDirection((current) => current === 'rtl' ? 'ltr' : 'rtl')}>Toggle ancestor direction</button>
    <div id="native-direction" style={{display: 'flex', gap:8}}><button>Native first</button><button>Native second</button></div>
    <button id="log-refresh" onClick={() => setTick((current) => current + 1)}>Show event log</button>
    <button id="native-button" className="native-check focus-native" onClick={() => log('native-click')}>Native control</button>
    <button id="native-none" className="native-none">No adjustment control</button>
    <div id="events" aria-live="off" data-tick={tick}>{JSON.stringify((window as any).__events)}</div>
  </main></ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
