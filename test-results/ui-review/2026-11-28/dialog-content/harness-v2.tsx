import { createRoot } from 'react-dom/client';
import { useRef, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

declare global {
  interface Window { qaEvents: unknown[]; qaRef: HTMLDivElement | null; }
}

window.qaEvents = [];
const params = new URLSearchParams(window.location.search);
const mode = params.get('mode') || 'long';
const rtl = params.has('rtl');
const enlarged = params.has('large');
const dividers = params.has('dividers');
const fullScreen = mode === 'fullscreen';
const bodyScroll = mode === 'body' || params.has('body');
const short = mode === 'short';
const hiddenOnly = mode === 'native';
const log = (type: string, detail?: unknown) => window.qaEvents.push({ type, detail, at: performance.now() });

function App() {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [extra, setExtra] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <ThemeProvider colorScheme={params.has('dark') ? 'dark' : 'light'} dir={rtl ? 'rtl' : 'ltr'}>
      <main data-harness-version="dialog-content-v2" style={{ padding: 16, fontFamily: 'Roboto, sans-serif' }}>
        <h1>DialogContent QA consumer</h1>
        {hiddenOnly ? (
          <section>
            <button data-testid="before">Before</button>
            <DialogContent data-testid="native-hidden" hidden={hidden}><button data-testid="hidden-child">Hidden content child</button></DialogContent>
            <div data-testid="bare-hidden" hidden={hidden}><button data-testid="bare-child">Bare hidden child</button></div>
            <button data-testid="after">After</button>
            <button data-testid="toggle-hidden" onClick={() => setHidden(!hidden)}>Toggle hidden</button>
            <DialogContent id="api-body" role="region" aria-label="API body" data-forwarded="yes" data-testid="api"
              className="consumer-body" dir="rtl" ref={(node) => { window.qaRef = node; }}
              style={{ padding: 10, border: '2px solid rgb(90, 70, 40)' }} onClick={() => log('body-click')}>
              <button data-testid="api-child" onClick={() => log('child-click')}>API child</button>
            </DialogContent>
          </section>
        ) : (
          <div data-testid="constrained-parent" style={params.has('constrained') ? { width: 260, height: 120, overflow: 'visible', border: '1px dotted gray' } : undefined}>
            <button data-testid="open" onClick={() => { log('open'); setOpen(true); }}>Open content dialog</button>
            <Dialog open={open} role="dialog" onClose={(_, reason) => { log('close-request', reason); setOpen(false); }}
              aria-label={params.has('noTitle') ? 'Journey review' : undefined} fullScreen={fullScreen} scroll={bodyScroll ? 'body' : 'paper'} initialFocus={titleRef} data-testid="popup">
              {!params.has('noTitle') && <DialogTitle ref={titleRef} tabIndex={-1} data-testid="title">{rtl ? 'مراجعة الرحلة' : 'Review journey'}</DialogTitle>}
              <DialogContent tabIndex={0} data-testid="content" id="content-body" aria-label="Journey content" dividers={dividers}
                ref={(node) => { window.qaRef = node; }}
                style={enlarged ? { fontSize: '28px', lineHeight: '40px' } : undefined}>
                {mode !== 'empty' && <><p data-testid="first" style={{ margin: 0 }}>{rtl ? 'تحقق من معلومات الرحلة قبل تأكيد الحجز. يمكن قراءة جميع التفاصيل عند التمرير.' : 'Review every journey detail before confirming. All ordinary prose should remain readable.'}</p>
                {!short && Array.from({ length: extra ? 55 : 40 }, (_, index) => <p key={index} style={{ margin: '12px 0' }} data-row={index}>{rtl ? `الرحلة ${index + 1}: تتوفر خيارات السفر للمسافرين ويمكن مراجعة التفاصيل بعناية قبل اتخاذ القرار.` : `Journey ${index + 1}: travelers can review destinations, dates and baggage information before deciding whether to continue.`}</p>)}
                {params.has('wide') && <pre data-testid="wide" style={{ width: 900 }}>Meaningfully two-dimensional consumer-authored content (intentional control).</pre>}
                <form id="journey-form" onSubmit={(event) => { event.preventDefault(); log('submit', new FormData(event.currentTarget).get('traveler')); }}>
                  <label htmlFor="traveler">{rtl ? 'اسم المسافر' : 'Traveler name'}</label>
                  <input id="traveler" name="traveler" defaultValue="Ada" data-testid="field" style={{ display: 'block', maxWidth: '100%', boxSizing: 'border-box', font: 'inherit' }} />
                  <button type="submit" data-testid="submit" style={{ font: 'inherit' }}>Submit traveler</button>
                </form>
                <button data-testid="nested-open" onClick={() => { log('nested-open'); setNested(true); }} style={{ font: 'inherit' }}>Review confirmation</button>
                <button data-testid="grow" onClick={() => setExtra(!extra)} style={{ font: 'inherit' }}>Toggle more content</button>
                <button data-testid="last" onClick={() => log('last-click')} style={{ display: 'block', font: 'inherit', marginTop: 12 }}>Last reachable item</button>
                <Dialog open={nested} onClose={() => setNested(false)} data-testid="nested">
                  <DialogTitle>Discard changes?</DialogTitle>
                  <DialogContent>A nested confirmation above a full-screen task.</DialogContent>
                  <DialogActions><button data-testid="nested-close" onClick={() => { log('nested-close'); setNested(false); }}>Keep editing</button></DialogActions>
                </Dialog>
                </>}
              </DialogContent>
              <DialogActions data-testid="actions"><button data-testid="close" onClick={() => { log('close-action'); setOpen(false); }}>Close content dialog</button><button type="submit" form="journey-form" data-testid="action-submit">Save traveler</button></DialogActions>
            </Dialog>
          </div>
        )}
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
