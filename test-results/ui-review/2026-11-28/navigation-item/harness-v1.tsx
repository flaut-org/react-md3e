import React, { forwardRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { NavigationBar, NavigationRail, NavigationDrawer, NavigationItem, ThemeProvider, Button, Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motion from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import '@fontsource/roboto/700.css';

const query = new URLSearchParams(location.search);
const mode = query.get('mode') ?? 'basic';
const family = query.get('family') ?? 'rail';
const direction = query.get('dir') ?? 'ltr';
const color = query.get('color') ?? 'light';
const brand = query.get('brand') ?? 'material';
const motionName = query.get('motion') ?? 'expressive';
const baseTheme = themes[brand] ?? themes.material;
const motionTheme = motion[motionName] ?? motion.expressive;
const theme = { ...baseTheme, ...motionTheme, cssVariables: { ...baseTheme.cssVariables, ...motionTheme.cssVariables } };
if (query.get('large') === 'true') {
  for (const [key, value] of Object.entries(theme.cssVariables)) {
    if (/--md-sys-typescale-label-(small|medium|large)-(size|line-height)$/.test(key)) {
      theme.cssVariables[key] = `calc(${value} * 2)`;
    }
  }
}
(window as any).qaEvents = [];
(window as any).qaRefs = {};
function emit(type, detail = {}) {
  (window as any).qaEvents.push({ time: performance.now(), type, ...detail });
}
const Div = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>((props, ref) => <div {...props} ref={ref} />);
const NativeButton = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>((props, ref) => <button {...props} ref={ref} />);
const RouterLink = forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>((props, ref) => <a {...props} ref={ref} />);
function Icon({ filled = false }) {
  return <svg data-glyph={filled ? 'filled' : 'outline'} aria-label="decorative house" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" /></svg>;
}
function App() {
  const [expanded, setExpanded] = useState(query.get('expanded') === 'true');
  const [value, setValue] = useState('home');
  const [modal, setModal] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [show, setShow] = useState(true);
  const [fieldDisabled, setFieldDisabled] = useState(true);
  const controlled = query.get('controlled');
  const cancel = query.get('cancel');
  function change(event, next) {
    emit('change', { value: next, preventedBefore: event.defaultPrevented });
    if (cancel === 'false') { return false; }
    if (cancel === 'native') { event.preventDefault(); return; }
    if (controlled === 'live') { setValue(next); }
  }
  const selection = controlled ? { value, onChange: change } : { defaultValue: 'home', onChange: change };
  function item(id, label, extra = {}) {
    return <NavigationItem key={id} data-testid={id} value={id} icon={<Icon />} selectedIcon={<Icon filled />} onClick={(event) => { emit('click', { id, native: event.nativeEvent.type }); if (cancel === 'item' && id !== 'home') { event.preventDefault(); } }} {...extra}>{label}</NavigationItem>;
  }
  const standard = <>{item('home', 'Ignored children', { label: 'Home' })}{show && item('saved', 'Saved', { badge: '7 unread' })}{item('disabled', 'Unavailable', { disabled: true })}{item('account', 'Account', { disableRipple: true })}</>;
  function nav(children, options = {}) {
    const common = { 'aria-label': 'QA destinations', 'data-testid': 'nav', ...selection, ...options };
    if (family === 'bar') { return <NavigationBar {...common} iconPosition={query.get('position') ?? 'top'}>{children}</NavigationBar>; }
    if (family === 'drawer') { return <NavigationDrawer {...common} variant="standard">{children}</NavigationDrawer>; }
    return <NavigationRail {...common} expanded={expanded}>{children}</NavigationRail>;
  }
  return <ThemeProvider theme={theme as any} colorScheme={color as any} dir={direction} data-harness-version="navigation-item-v1" style={{ minHeight: '100vh', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)', padding: 16, boxSizing: 'border-box' }}>
    <main><h1 style={{ font: '24px Roboto, sans-serif', margin: '0 0 16px' }}>NavigationItem QA: {mode}</h1>
    <input data-testid="before" aria-label="Before navigation" defaultValue="Before" />
    {mode === 'basic' && <><div style={{ display: 'flex', height: family === 'bar' ? 'auto' : 380 }}><div data-testid="host" style={{ display: 'flex', maxWidth: '100%', minWidth: 0 }}>{nav(standard)}</div><div data-testid="neighbor" style={{ flex: 1, minWidth: 0 }} /></div><button data-testid="expand" onClick={() => setExpanded(!expanded)}>Toggle expanded</button><button data-testid="filter" onClick={() => setShow(!show)}>Filter Saved</button></>}
    {mode === 'links' && nav(<>{item('home', 'Home link', { href: '#home' })}{item('saved', 'Saved link', { href: '#saved' })}{item('newtab', 'New tab', { href: '#newtab', target: '_blank' })}{item('download', 'Download', { href: 'data:text/plain,qa', download: 'qa.txt' })}{item('disabled', 'Disabled link', { href: '#disabled', disabled: true })}{item('router', 'Router link', { href: '#router', component: RouterLink })}</>)}
    {mode === 'poly' && <>{nav(<>
      {item('intrinsic', 'Intrinsic div', { component: 'div', ref: (node) => { (window as any).qaRefs.intrinsic = node?.tagName; } })}
      {item('function', 'Function div', { component: Div, ref: (node) => { (window as any).qaRefs.function = node?.tagName; } })}
      {item('nativeFunction', 'Function button', { component: NativeButton })}
      {item('intrinsicDisabled', 'Intrinsic disabled', { component: 'div', disabled: true })}
      {item('functionDisabled', 'Function disabled', { component: Div, disabled: true })}
      {item('hidden', 'Hidden destination', { hidden: true })}
      {item('props', 'Forwarded props', { title: 'Forwarded title', 'data-native-probe': 'yes', style: { outlineOffset: 7 }, ref: (node) => { (window as any).qaRefs.props = node?.tagName; } })}
    </>)}<button hidden data-testid="nativeHidden">Bare hidden button</button><button data-testid="bareButton">Bare button</button><div data-testid="bareDiv" role="button" tabIndex={0}>Bare nonnative semantics control</div></>}
    {mode === 'fieldset' && <form onSubmit={(event) => { event.preventDefault(); emit('submit'); }}><fieldset disabled={fieldDisabled}><legend><button data-testid="legendButton" type="button" onClick={() => emit('legend')}>Bare legend button</button></legend><NavigationBar aria-label="Fieldset navigation" {...selection}>{item('home', 'Home')}{item('saved', 'Saved')}{item('linked', 'Link in disabled fieldset', { href: '#fieldset' })}</NavigationBar><button data-testid="bareFieldset" type="button" onClick={() => emit('bareFieldset')}>Bare fieldset button</button></fieldset><button type="button" data-testid="toggleFieldset" onClick={() => setFieldDisabled(!fieldDisabled)}>Toggle fieldset</button><button type="submit" data-testid="submit">Submit control</button></form>}
    {mode === 'boundary' && <><div data-testid="constrained" style={{ width: query.get('width') ?? 220, maxWidth: '100%', height: family === 'bar' ? 'auto' : 330, display: 'flex', overflow: 'auto', border: '1px solid currentColor', '--md-navigation-rail-expanded-width': '220px' } as any}>{nav(<>{item('home', 'Home')}{item('long', 'International destinations and saved journeys', { badge: '24' })}{item('localized', 'Мої збережені подорожі', { badge: '7' })}</>, family === 'rail' ? { expanded: true } : {})}</div></>}
    {mode === 'scroll' && <div data-testid="outerScroll" style={{ height: 230, overflow: 'auto', border: '1px solid currentColor', maxWidth: 420 }}><div style={{ height: 60 }}>Constrained parent</div><div style={{ height: 140, display: 'flex', overflow: 'hidden' }}>{nav(<>{Array.from({ length: 9 }, (_, i) => item(`route${i}`, `Route ${i}`))}</>)}</div><div style={{ height: 70 }}>Parent end</div></div>}
    {mode === 'modal' && <><button data-testid="openDialog" onClick={() => setDialog(true)}>Open containing dialog</button><Dialog open={dialog} onClose={() => setDialog(false)} aria-labelledby="outerTitle"><DialogTitle id="outerTitle">Navigation integration dialog</DialogTitle><DialogContent><p>Modal drawer is nested in this dialog.</p><NavigationDrawer aria-label="Nested drawer destinations" open={modal} onOpenChange={setModal} trigger={<Button data-testid="openDrawer">Open nested drawer</Button>} {...selection} footer={<Button data-testid="closeDrawer" onClick={() => setModal(false)}>Close nested drawer</Button>}>{standard}</NavigationDrawer><Button data-testid="closeDialog" onClick={() => setDialog(false)}>Close outer dialog</Button></DialogContent></Dialog></>}
    <input data-testid="after" aria-label="After navigation" defaultValue="After" />
    <output aria-label="Harness ready" data-testid="ready">Ready navigation-item-v1</output>
    </main>
  </ThemeProvider>;
}
document.addEventListener('focusin', (event) => emit('focus', { id: (event.target as HTMLElement)?.dataset.testid ?? (event.target as HTMLElement)?.tagName }));
createRoot(document.getElementById('root')!).render(<App />);
