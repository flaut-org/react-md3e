import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import themes from '../../../../stories/themes.generated.json';

const params = new URLSearchParams(location.search);
const mode = params.get('mode') ?? 'basic';
const rtl = params.has('rtl');
const full = mode === 'full' || mode === 'full-hidden' || mode === 'full-long';
const hasIcon = params.has('icon');
const hidden = mode === 'hidden' || mode === 'full-hidden';
const scale = Number(params.get('scale') ?? 1);
const scheme = params.get('scheme') === 'dark' ? 'dark' : 'light';
const themeKey = params.get('theme') === 'expressive' ? 'expressive' : 'material';
document.documentElement.style.fontSize = `${16 * scale}px`;
document.documentElement.dir = rtl ? 'rtl' : 'ltr';
document.documentElement.lang = rtl ? 'ar' : 'en';
const log: unknown[] = [];
const titles = {
  basic: 'Save this collection?',
  long: 'Reiseplanung für internationale Familien und barrierefreie Verbindungen gemeinsam bestätigen',
  cjk: '旅行コレクションを保存して、家族と一緒に新しい目的地を計画しますか',
  unbroken: 'Reiseplanungsbestätigungszusammenfassungsaktualisierungsverarbeitung',
  'full-long': 'Reiseplanung für internationale Familien und barrierefreie Verbindungen gemeinsam bestätigen',
};
const initialText = rtl ? 'هل تريد حفظ مجموعة الرحلات الجديدة ومشاركتها مع العائلة؟' : titles[mode] ?? 'Edit journey';
const icon = <svg viewBox="0 0 24 24" role="img" aria-label="Decorative journey icon" data-testid="icon-svg"><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" /></svg>;

function App() {
  const [open, setOpen] = useState(false);
  const [nestedOpen, setNestedOpen] = useState(false);
  const [text, setText] = useState(initialText);
  const [id, setId] = useState('current-title');
  const [generation, setGeneration] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const refCallback = (node: HTMLHeadingElement | null) => {
    titleRef.current = node;
    log.push({ type: 'ref', tag: node?.tagName ?? null, id: node?.id ?? null, time: performance.now() });
  };
  const close = (source: string) => {
    log.push({ type: 'close', source, time: performance.now() });
    setOpen(false);
  };
  Object.assign(window, { __dialogTitleQA: { log, version: 'dialog-title-v1', currentRef: () => ({ tag: titleRef.current?.tagName, id: titleRef.current?.id, connected: titleRef.current?.isConnected }), open: () => setOpen(true) } });

  return <ThemeProvider theme={themes[themeKey]} colorScheme={scheme} data-harness-version="dialog-title-v1" dir={rtl ? 'rtl' : 'ltr'}>
    <style>{`body{margin:0;font-family:Roboto,Arial,sans-serif}main{padding:24px}.controls{display:flex;gap:12px;flex-wrap:wrap}button{font:inherit;padding:8px 12px;min-height:40px}.close{flex:0 0 40px;width:40px;height:40px;padding:0}.origin{width:180px;height:100px;overflow:hidden;border:1px solid #888}.native-prop{font-style:italic}`}</style>
    <main>
      <h1>DialogTitle public consumer</h1>
      <p>Mode {mode}; {themeKey}; {scheme}; scale {scale}.</p>
      <div className="origin"><button data-testid="open" onClick={() => { log.push({ type: 'open', time: performance.now() }); setOpen(true); }}>Open title audit</button>
        <Dialog open={open} onClose={(_, reason) => close(reason)} fullScreen={full} fullWidth initialFocus={mode === 'focus' ? titleRef : undefined} aria-label={hidden ? 'Explicit hidden-title modal' : undefined} data-testid="popup">
          <DialogTitle key={generation} id={id} ref={refCallback} icon={hasIcon ? icon : undefined} hidden={hidden} tabIndex={mode === 'focus' ? -1 : undefined} lang={rtl ? 'ar' : 'de'} title="Native tooltip" data-testid="title" data-native-prop="present" className="native-prop" style={{ fontStyle: 'normal' }} onClick={() => log.push({ type: 'title-click', time: performance.now() })}>
            {full && <button className="close" aria-label="Close task" data-testid="header-close" onClick={() => close('header-close')}>×</button>}
            <span data-testid="headline-text">{text}</span>
          </DialogTitle>
          <DialogContent data-testid="content">
            <DialogContentText data-testid="body-text">Review the journey details before saving.</DialogContentText>
            {hidden && <h2 hidden data-testid="native-hidden">Native hidden heading control</h2>}
            <div className="controls">
              <button data-testid="update" onClick={() => { setText('Updated itinerary'); setId('updated-title'); }}>Update name and ID</button>
              <button data-testid="remount" onClick={() => setGeneration((value) => value + 1)}>Remount title</button>
              <button data-testid="nested-open" onClick={() => setNestedOpen(true)}>Open nested prompt</button>
            </div>
            {(mode === 'scroll' || full) && Array.from({ length: 30 }, (_, i) => <p key={i}>Journey {i + 1}: keep the title understandable while reviewing details.</p>)}
          </DialogContent>
          <DialogActions><button data-testid="cancel" onClick={() => close('cancel')}>Cancel</button><button data-testid="save" onClick={() => close('save')}>Save</button></DialogActions>
          <Dialog open={nestedOpen} onClose={() => setNestedOpen(false)} data-testid="nested-popup">
            <DialogTitle id="nested-title" data-testid="nested-title">Discard changes?</DialogTitle>
            <DialogContent><DialogContentText>Pending changes will be removed.</DialogContentText></DialogContent>
            <DialogActions><button data-testid="nested-close" onClick={() => setNestedOpen(false)}>Keep editing</button></DialogActions>
          </Dialog>
        </Dialog>
      </div>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
