import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, DateRangePicker, DateRangeField, Dialog, DialogActions, DialogContent, DialogTitle, Popover, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';

const q = new URLSearchParams(location.search);
const events: any[] = [];
const log = (type: string, ...payload: any[]) => {
  events.push({ time: performance.now(), type, payload: payload.map((v) => typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v) });
  const out = document.getElementById('events');
  if (out) out.textContent = JSON.stringify(events, null, 2);
};
const initial = q.has('empty') ? [null, null] : ['2024-02-10', '2024-02-15'];
const variant = q.get('variant') || 'modal';
const controlled = q.has('controlled');
const nested = q.has('nested');

function App() {
  const [value, setValue] = useState(initial);
  const [open, setOpen] = useState(false);
  const [parentOpen, setParentOpen] = useState(false);
  const [cancelReset, setCancelReset] = useState(false);
  const [disabled, setDisabled] = useState(q.has('disabled'));
  const [fieldsetDisabled, setFieldsetDisabled] = useState(q.has('fieldset'));
  const [lateHost, setLateHost] = useState(q.has('earlyHost'));
  const host = useRef<HTMLDivElement>(null);
  const stableContainer = useRef(() => q.get('container') === 'static' ? document.getElementById('static-container') : host.current).current;
  const form = useRef<HTMLFormElement>(null);
  (window as any).qa = { events, setValue, setOpen, setDisabled, setFieldsetDisabled, setLateHost, setCancelReset,
    formData: () => Object.fromEntries(new FormData(form.current!)), getValue: () => value, getOpen: () => open };
  const common: any = {
    label: q.has('long') ? 'Період подорожі з початковою та кінцевою датою бронювання' : 'Travel dates',
    name: 'trip', valueFormat: 'iso', defaultValue: controlled ? undefined : initial,
    value: controlled ? value : undefined,
    variant, calendars: Number(q.get('calendars') || 2), fieldType: q.has('multi') ? 'multi-input' : 'single-input',
    today: '2024-02-29', referenceDate: '2024-02-10', format: q.has('format') ? 'MM/dd/yyyy' : undefined,
    locale: q.get('locale') || 'en-US', required: q.has('required'), disabled, readOnly: q.has('readonly'),
    clearable: true, defaultMode: q.has('input') ? 'input' : 'calendar',
    minDate: q.has('bounds') ? '2024-02-05' : undefined, maxDate: q.has('bounds') ? '2024-04-25' : undefined,
    shouldDisableDate: q.has('interior') ? (day: any) => day.toString() === '2024-02-12' : undefined,
    closeOnSelect: q.has('confirm') ? false : undefined,
    fullScreen: q.has('fullscreen') ? true : undefined,
    open: q.has('openControlled') ? open : undefined,
    container: q.has('container') ? stableContainer : undefined,
    onOpen: () => { log('open'); if (q.has('openControlled') && !q.has('noecho')) setOpen(true); },
    onClose: (reason: string) => { log('close', reason); if (q.has('openControlled') && !q.has('noecho')) setOpen(false); },
    onChange: (next: any, context: any) => { log('change', next, context); if (controlled && !q.has('noecho')) setValue(next); },
    onAccept: (next: any, context: any) => log('accept', next, context),
    onError: (error: any, next: any) => log('error', error, next),
    onRangePositionChange: (position: any) => log('position', position),
    onMonthChange: (month: any) => log('month', String(month)),
    helperText: 'MM/DD/YYYY – MM/DD/YYYY',
    fullWidth: true,
  };
  const picker = <div id="picker-host" style={q.has('stress') ? { width: 260, height: 100, overflow: 'hidden', transform: 'translateZ(0)', marginLeft: 'auto' } : { width: q.has('long') ? 360 : 400, maxWidth: '100%' }}>{q.has('fieldControl') ? <DateRangeField label="Travel dates" name="trip" valueFormat="iso" locale="en-US" format={q.has('format') ? 'MM/dd/yyyy' : undefined} fieldType={q.has('multi') ? 'multi-input' : 'single-input'} defaultValue={initial as any} onChange={(v,c) => log('change',v,c)} /> : <DateRangePicker {...common} />}</div>;
  const palette: any = (themes as any)[q.get('brand') || 'material'];
  const motion: any = (motionSchemes as any)[q.get('motion') || 'expressive'];
  return <ThemeProvider data-harness-version="drp-v5" theme={{ ...palette, ...motion, cssVariables: { ...palette.cssVariables, ...motion.cssVariables } }} colorScheme={q.get('theme') === 'dark' ? 'dark' : 'light'} dir={q.get('dir') || 'ltr'} style={{ minHeight: '100vh', padding: 24, boxSizing: 'border-box' }}>
    <main>
      <h1 style={{ fontSize: '1.4rem' }}>Date range independent QA</h1>
      <input id="before" aria-label="Before picker" placeholder="Before" />
      <form id="qa-form" ref={form} onSubmit={(event) => { event.preventDefault(); log('submit', Object.fromEntries(new FormData(event.currentTarget))); }} onReset={(event) => { log('reset-react-before', { cancelReset, defaultPrevented: event.defaultPrevented, trusted: event.nativeEvent.isTrusted }); if (cancelReset) event.preventDefault(); log('reset-react-after', { defaultPrevented: event.defaultPrevented }); }}>
        {nested ? <><Button id="parent-opener" onClick={() => setParentOpen(true)}>Open parent dialog</Button><Dialog open={parentOpen} onClose={(_e, reason) => { log('parent-close', reason); setParentOpen(false); }} role="dialog"><DialogTitle>Trip settings</DialogTitle><DialogContent>{picker}<Popover aria-label="Travel note" trigger={<Button>Travel note</Button>}><input aria-label="Nested note" /></Popover></DialogContent><DialogActions><Button onClick={() => setParentOpen(false)}>Close parent</Button></DialogActions></Dialog></> : <fieldset disabled={fieldsetDisabled} id="qa-fieldset" style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}><legend><input aria-label="Legend input" defaultValue="legend" /></legend>{picker}<input aria-label="Bare start" name="bare.start" defaultValue="2024-02-10" /><input aria-label="Bare end" name="bare.end" defaultValue="2024-02-15" /></fieldset>}
        <button type="submit" id="submit">Submit form</button><button type="reset" id="reset">Reset form</button>
      </form>
      <label><input type="checkbox" id="cancel-reset" checked={cancelReset} onChange={(e) => setCancelReset(e.target.checked)} />Cancel reset</label>
      <input id="after" aria-label="After picker" placeholder="After" />
      <details><summary>Diagnostic events</summary><pre id="events" /></details>
      {lateHost && <div id="custom-container" ref={host} style={{ colorScheme: 'dark' }} />}
      <output id="consumer-value" style={{ display: 'block' }}>{JSON.stringify(value)}</output>
    </main>
  </ThemeProvider>;
}
document.addEventListener('focusin', (e) => log('focusin', (e.target as HTMLElement).getAttribute('aria-label') || (e.target as HTMLElement).id || (e.target as HTMLElement).textContent));
document.addEventListener('reset', (e) => { queueMicrotask(() => log('reset-native-final', { defaultPrevented: e.defaultPrevented, trusted: e.isTrusted })); });
createRoot(document.getElementById('root')!).render(<App />);
