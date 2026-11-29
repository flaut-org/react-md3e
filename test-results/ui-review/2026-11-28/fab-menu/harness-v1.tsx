import { Fragment, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, FabMenu, FabMenuItem, Button, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from '/stories/themes.generated.json';
import motionSchemes from '/stories/motion-schemes.generated.json';

const params = new URLSearchParams(location.search);
const size = (params.get('size') || 'regular') as 'regular' | 'medium' | 'large';
const color = (params.get('color') || 'primary') as 'primary' | 'secondary' | 'tertiary';
const scheme = (params.get('scheme') || 'light') as 'light' | 'dark';
const dir = params.get('dir') || 'ltr';
const mode = params.get('mode') || 'uncontrolled';
const parent = params.get('parent') || 'normal';
const six = params.get('count') !== '2';
const long = params.has('long');
const selectedMotion = params.get('motion') || 'expressive';
const brand = params.get('brand') || 'material';
const theme = { ...themes[brand], ...motionSchemes[selectedMotion], cssVariables: { ...themes[brand].cssVariables, ...motionSchemes[selectedMotion].cssVariables } };
const icon = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" /></svg>;
const labels = dir === 'rtl'
  ? ['إنشاء مستند جديد طويل مع خيارات إضافية', 'إنشاء مجلد جديد', 'رفع ملف غير متاح', 'إبقاء القائمة مفتوحة', 'إنشاء نموذج جديد', 'إنشاء عرض تقديمي جديد طويل']
  : ['Document', 'Folder', 'Upload unavailable', 'Keep menu open', 'Form', 'Presentation'];

window.qaEvents = [];
const log = (kind, data = {}) => window.qaEvents.push({ kind, ...data, time: performance.now() });

function App() {
  const [open, setOpen] = useState(mode === 'held-open' || params.has('defaultOpen'));
  const [dialog, setDialog] = useState(params.has('dialog'));
  const [result, setResult] = useState(false);
  const [extra, setExtra] = useState(true);
  const wrapper = useRef(null);
  const toggle = useRef(null);
  const portal = useRef(null);
  const controlled = ['tracked', 'held-open', 'held-closed'].includes(mode);
  const eventInfo = (event) => ({ type: event.type, constructor: event.constructor.name, defaultPrevented: event.defaultPrevented });

  useEffect(() => {
    window.qaRefs = { wrapper: wrapper.current?.tagName, toggle: toggle.current?.tagName };
    window.qaSetOpen = setOpen;
    window.qaSetExtra = setExtra;
  });

  const rootStyle = parent === 'normal'
    ? { position: 'fixed', insetInlineEnd: 24, bottom: 24 }
    : { position: 'absolute', insetInlineEnd: 12, bottom: 12 };
  const menu = (
    <FabMenu
      ref={wrapper}
      data-testid="subject"
      id="fab-wrapper"
      style={rootStyle}
      dir={dir}
      label="Create actions"
      closeLabel="Close create actions"
      size={size}
      color={color}
      icon={icon}
      lowered={params.has('lowered')}
      disabled={params.has('disabled')}
      defaultOpen={params.has('defaultOpen')}
      {...(controlled ? { open: mode === 'held-open' ? true : mode === 'held-closed' ? false : open } : {})}
      fabProps={{ ref: toggle, id: 'fab-toggle', title: 'Create related action', onClick: () => log('fab-click'), disableRipple: params.has('noRipple') }}
      menuProps={{
        'data-testid': 'popup',
        ...(params.has('popupName') ? { 'aria-label': 'Custom action popup' } : {}),
        ...(params.has('modal') ? { modal: params.get('modal') === 'true' } : {}),
        ...(params.has('customPortal') ? { container: () => portal.current } : {}),
        ...(params.has('dispose') ? { keepMounted: false } : {}),
      }}
      onOpenChange={(next, event) => {
        log('open-change', { next, ...eventInfo(event) });
        if (mode === 'veto-open-false' && next) { return false; }
        if (mode === 'veto-open-prevent' && next) { event.preventDefault(); }
        if (mode === 'tracked') { setOpen(next); }
        return undefined;
      }}
      onClose={(event, reason) => {
        log('close', { reason, ...eventInfo(event) });
        if (mode === 'veto-close-false') { return false; }
        if (mode === 'veto-close-prevent') { event.preventDefault(); }
        return undefined;
      }}
    >
      {(six ? labels : labels.slice(0, 2)).map((label, index) => (
        <Fragment key={label}>
          {(index !== 4 || extra) && <FabMenuItem
            icon={icon}
            disabled={index === 2}
            data-testid={`action-${index}`}
            onClick={(event) => {
              log('action', { index, defaultPrevented: event.defaultPrevented });
              if (index === 3) { return false; }
              if (params.has('resultDialog')) { setResult(true); }
              return undefined;
            }}
          >{long ? `${label} — ${dir === 'rtl' ? 'خيارات إضافية لإنشاء عنصر مرتبط جديد' : 'Create a related item with a deliberately long localized label'}` : label}</FabMenuItem>}
        </Fragment>
      ))}
    </FabMenu>
  );
  const content = parent === 'normal' ? menu : (
    <div data-testid="scroll-parent" style={{ position: 'relative', margin: 32, width: 'calc(100% - 64px)', height: 'calc(100dvh - 160px)', overflow: 'auto', transform: 'translateZ(0)', border: '2px solid currentColor' }}>
      <div style={{ position: 'relative', minHeight: 300, height: '120%', overflow: 'hidden' }}>
        <p>Overflow-hidden transformed scrolling consumer</p>{menu}
      </div>
    </div>
  );

  return <ThemeProvider theme={theme} colorScheme={scheme} dir={dir} data-harness-version="fab-menu-v1" style={{ minHeight: '100dvh', color: 'var(--md-sys-color-on-surface)', background: 'var(--md-sys-color-surface)', fontFamily: 'Roboto, sans-serif' }}>
    <style>{`*{box-sizing:border-box}html,body{margin:0}button,input{font:inherit}h1{font-size:20px;margin:0;padding:12px}.controls{display:flex;gap:8px;flex-wrap:wrap;padding:8px}.text-scale [data-md3-fab-menu-popup]{--md-sys-typescale-title-medium-size:32px;--md-sys-typescale-title-medium-line-height:48px}`}</style>
    <h1>FabMenu independent consumer</h1>
    <div className="controls">
      <button id="before" onClick={() => log('outside-before')}>Before menu</button>
      <button id="after" onClick={() => log('outside-after')}>After menu</button>
      <button onClick={() => setDialog(true)}>Open parent dialog</button>
      <button onClick={() => setOpen(!open)}>Programmatic open</button>
    </div>
    <form id="qa-form" onSubmit={(event) => { event.preventDefault(); log('submit'); }}>{params.has('dialog') || params.has('popover') ? null : content}</form>
    <ThemeProvider colorScheme={scheme === 'light' ? 'dark' : 'light'}><div id="custom-portal" ref={portal}/></ThemeProvider>
    {params.has('dialog') && <Dialog open={dialog} role="dialog" onClose={(_event, reason) => { log('parent-close', { reason }); setDialog(false); }}>
      <DialogTitle>Parent dialog</DialogTitle><DialogContent style={{ height: 'min(500px,70dvh)', position: 'relative' }}>{menu}</DialogContent>
    </Dialog>}
    {params.has('popover') && <Popover aria-label="Parent popover" trigger={<Button data-testid="parent-popover-toggle">Parent popover</Button>}><div style={{ position: 'relative', width: 260, height: 240 }}>{menu}</div></Popover>}
    <Dialog open={result} role="dialog" onClose={() => setResult(false)}><DialogTitle>Action result</DialogTitle><DialogContent><button onClick={() => setResult(false)}>Finish result</button></DialogContent></Dialog>
    <output data-testid="state" data-open={open}/>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')).render(<App/>);
