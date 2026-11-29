import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Menu, MenuRadioItem, MenuRadioGroup, MenuSubmenu, Dialog, DialogTitle, DialogContent, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motion from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const query = new URLSearchParams(location.search);
const scenario = query.get('case') || 'basic';
const dir = query.get('dir') || 'ltr';
const events: object[] = [];
Object.assign(window, { qaEvents: events, qaHarnessVersion: 'MRI-v2' });

function App() {
  const [value, setValue] = useState('a');
  const [dialog, setDialog] = useState(false);
  const [, update] = useState(0);
  const ref = useRef<HTMLElement>(null);
  Object.assign(window, { qaGetRef: () => ref.current });
  const log = (event: object) => { events.push({ time: performance.now(), ...event }); update(events.length); };
  const brand = query.get('brand') || 'material';
  const scheme = query.get('motion') || 'expressive';
  const baseTheme = themes[brand] || themes.material;
  const theme = { ...baseTheme, ...motion[scheme], cssVariables: { ...baseTheme.cssVariables, ...motion[scheme].cssVariables } };
  const isLong = scenario === 'long';
  const isMotion = scenario === 'motion';
  const width = isLong ? 240 : 260;
  const cancel = query.get('cancel');
  const fixed = query.get('control') === 'fixed';
  const controlled = fixed || query.get('control') === 'live';
  const stay = query.get('stay') === '1';
  const disabledGroup = query.get('disabledGroup') === '1';
  const density = Number(query.get('density') || 0) as 0 | -1 | -2 | -3;
  const label = (normal: string) => dir === 'rtl' ? `${normal} ترتيب الرحلات حسب الأسعار` : normal;
  const change = (event: Event, next: string) => {
    log({ type: 'change', value: next, eventType: event.type, defaultPrevented: event.defaultPrevented });
    if (cancel === 'groupFalse') { return false; }
    if (cancel === 'groupPrevent') { event.preventDefault(); return; }
    if (controlled && !fixed) { setValue(next); }
  };
  const click = (event: React.MouseEvent<HTMLElement>, id: string) => {
    log({ type: 'click', item: id, eventType: event.nativeEvent.type, defaultPrevented: event.defaultPrevented });
    if (cancel === 'itemFalse' && id === 'b') { return false; }
    if (cancel === 'itemPrevent' && id === 'b') { event.preventDefault(); }
  };
  const rows = (prefix = '') => <>
    <MenuRadioGroup label="Sort order" disabled={disabledGroup} {...(controlled ? { value: fixed ? 'a' : value } : { defaultValue: 'a' })} onChange={change} data-testid={`${prefix}group`}>
      <MenuRadioItem ref={ref} data-testid={`${prefix}a`} value="a" textValue="Alpha" closeOnClick={stay ? false : undefined} leading={<span>★</span>} trailing="⌘1" supportingText="Recommended order" onClick={event => click(event, 'a')}><b>{label('Alpha')}</b></MenuRadioItem>
      <MenuRadioItem data-testid={`${prefix}b`} value="b" closeOnClick={stay ? false : undefined} leading="☆" trailing="⌘2" supportingText={isLong ? 'Additional information remains readable when the label wraps across several lines.' : undefined} onClick={event => click(event, 'b')}>{label(isLong ? 'Beta destinations with unusually long translated flight ordering criteria' : 'Beta')}</MenuRadioItem>
      <MenuRadioItem data-testid={`${prefix}disabled`} value="disabled" disabled onClick={event => click(event, 'disabled')}>{label('Unavailable')}</MenuRadioItem>
      <MenuRadioItem data-testid={`${prefix}hidden`} value="hidden" hidden onClick={event => click(event, 'hidden')}>Hidden candidate</MenuRadioItem>
      {isLong && Array.from({ length: 10 }, (_, i) => <MenuRadioItem key={i} value={`extra${i}`} closeOnClick={false} data-testid={`extra-${i}`}>{`Destination ${i + 1} with long descriptive text`}</MenuRadioItem>)}
    </MenuRadioGroup>
    {!isMotion && !isLong && <MenuRadioGroup label="Currency" defaultValue="x" onChange={(event, next) => log({ type: 'otherChange', value: next, eventType: event.type })}>
      <MenuRadioItem data-testid={`${prefix}x`} value="x" closeOnClick={false}>Euro</MenuRadioItem>
      <MenuRadioItem data-testid={`${prefix}y`} value="y" closeOnClick={false}>Yen</MenuRadioItem>
    </MenuRadioGroup>}
  </>;
  const menu = (prefix = '') => <Menu trigger={<Button data-testid={`${prefix}trigger`}>{prefix ? 'Dialog sorting' : 'Choose sorting'}</Button>} data-testid={`${prefix}menu`} dir={dir} variant={query.get('variant') === 'vibrant' ? 'vibrant' : 'standard'} density={density} modal={query.get('modal') !== '0'} style={{ width }} onOpenChange={(open, event) => log({ type: 'open', open, eventType: event.type })} onClose={(event, reason) => log({ type: 'close', reason, eventType: event.type })}>
    {rows(prefix)}
  </Menu>;
  const scale = query.get('font') === 'large' ? {
    '--md-sys-typescale-label-large-size': '24px', '--md-sys-typescale-label-large-line-height': '32px',
    '--md-sys-typescale-body-small-size': '20px', '--md-sys-typescale-body-small-line-height': '28px',
  } : {};
  return <ThemeProvider theme={theme} colorScheme={query.get('dark') === '1' ? 'dark' : 'light'} dir={dir} data-harness-version="MRI-v2" style={{ minHeight: '100vh', padding: 20, boxSizing: 'border-box', ...scale }}>
    <main>
      <h1 style={{ font: '500 20px Roboto', margin: '0 0 16px' }}>MenuRadioItem audit</h1>
      <div id="parent" style={query.get('parent') === 'constrained' ? { width: 180, height: 70, overflow: 'hidden', transform: 'translateZ(0)', border: '1px solid' } : {}}>
        <input aria-label="Before menu" data-testid="before" style={{ width: 110, display: 'block', marginBottom: 10 }} />
        {menu()}
      </div>
      <input aria-label="After menu" data-testid="after" style={{ width: 110, display: 'block', marginTop: 10 }} />
      <div hidden data-testid="native-hidden">Native hidden reference</div>
      <Button data-testid="open-dialog" onClick={() => setDialog(true)}>Open dialog</Button>
      <Menu trigger={<Button data-testid="sub-trigger">Nested choices</Button>} dir={dir} data-testid="sub-root">
        <MenuSubmenu label="Sort submenu" data-testid="submenu"><MenuRadioGroup label="Nested ordering" defaultValue="one"><MenuRadioItem value="one">One</MenuRadioItem><MenuRadioItem value="two" data-testid="nested-two">Two</MenuRadioItem></MenuRadioGroup></MenuSubmenu>
      </Menu>
      <Dialog open={dialog} onClose={() => setDialog(false)}><DialogTitle>Choose ordering in dialog</DialogTitle><DialogContent>{menu('dialog-')}</DialogContent></Dialog>
      <button data-testid="native-control" type="button">Native focus control</button>
      <div data-testid="color-auto" style={{ background: 'rgb(255,0,0)', color: 'rgb(0,0,255)', forcedColorAdjust: 'auto' }}>Native auto</div><div data-testid="color-none" style={{ background: 'rgb(255,0,0)', color: 'rgb(0,0,255)', forcedColorAdjust: 'none' }}>Native none</div>
      <output data-testid="log" style={{ display: 'block', font: '12px monospace', maxWidth: 600, overflowWrap: 'anywhere', marginTop: 20 }}>{JSON.stringify(events)}</output>
      <output data-testid="ref-state">{String(Boolean(ref.current))}</output>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
