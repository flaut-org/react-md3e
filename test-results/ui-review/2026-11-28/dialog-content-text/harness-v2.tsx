import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, ThemeProvider,
} from '@flaut-travel/react-md3e';
import { DialogContentText as SubpathText } from '@flaut-travel/react-md3e/dialog';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';

const shortText = 'Keep your favorite journeys together so you can find them later.';
const initial = {
  open: false, text: shortText, show: true, hidden: false, id: 'qa-description',
  scheme: 'light', brand: 'material', dir: 'ltr', lang: 'en', scale: 1,
  link: false, child: false, nativeControl: false, customStyle: false,
  subpath: false, keepMounted: false, explicitDescription: false, motion: 'expressive', focusable: false, undefinedDescription: false,
};
const events: Array<{type: string; at: number; [key: string]: unknown}> = [];

function App() {
  const [state, setState] = useState(initial);
  const paragraphRef = useRef<HTMLParagraphElement | null>(null);
  const [child, setChild] = useState(false);
  const theme = {
    ...themes[state.brand], ...motionSchemes[state.motion],
    cssVariables: { ...themes[state.brand].cssVariables, ...motionSchemes[state.motion].cssVariables },
  };
  const TextPart = state.subpath ? SubpathText : DialogContentText;
  const log = (type: string, data = {}) => events.push({type, at: performance.now(), ...data});

  useEffect(() => {
    (window as any).qa = {
      set: (next: object) => setState((old) => ({...old, ...next})),
      getState: () => state,
      events,
      ref: () => ({tag: paragraphRef.current?.tagName, id: paragraphRef.current?.id, paragraph: paragraphRef.current instanceof HTMLParagraphElement}),
      focus: () => paragraphRef.current?.focus(),
      shortText,
      exportsEqual: SubpathText === DialogContentText,
    };
  });

  return (
    <ThemeProvider theme={theme} colorScheme={state.scheme as any} dir={state.dir} lang={state.lang} data-harness-version="dct-v2">
      <main style={{padding: 16, fontFamily: 'Roboto, sans-serif'}}>
        <h1 style={{fontSize: 20}}>DialogContentText QA</h1>
        <div data-testid="constrained-parent" style={{width: 220, height: 90, overflow: 'hidden'}}>
          <button id="opener" type="button" onClick={() => {log('open');setState((old) => ({...old, open: true}));}}>Open prompt</button>
        </div>
        <output id="events" style={{display: 'block'}}>Diagnostic consumer — public built package</output>
        <Dialog
          open={state.open}
          keepMounted={state.keepMounted}
          role="dialog"
          onClose={(_, reason) => {log('close-request', {reason});setState((old) => ({...old, open: false}));}}
          {...(state.explicitDescription ? {'aria-describedby': 'alternate-description'} : state.undefinedDescription ? {'aria-describedby': undefined} : {})}
          data-testid="popup"
        >
          <DialogTitle data-testid="title">Save this collection?</DialogTitle>
          <DialogContent data-testid="content">
            {state.show && <TextPart
              ref={paragraphRef}
              id={state.id || undefined}
              hidden={state.hidden}
              className="qa-description"
              data-testid="description"
              data-forwarded="native-value"
              title="Supporting prompt"
              lang={state.lang}
              dir={state.dir}
              tabIndex={state.focusable ? -1 : undefined}
              style={{fontSize: state.scale === 1 ? undefined : `${14 * state.scale}px`, lineHeight: state.scale === 1 ? undefined : `${20 * state.scale}px`, fontStyle: state.customStyle ? 'italic' : undefined}}
              onClick={() => log('description-click')}
            >
              {state.text}
              {state.link && <> <a id="description-link" href="#details" onClick={(event) => {event.preventDefault();log('link-activate');}}>Read details</a></>}
            </TextPart>}
            {state.explicitDescription && <p id="alternate-description">Explicit alternate description.</p>}
            {state.nativeControl && <>
              <p id="native-control" hidden={state.hidden} style={{margin: 0, fontSize: `${14 * state.scale}px`, lineHeight: `${20 * state.scale}px`}}>{state.text}</p>
              <p id="native-wrap-control" style={{margin: 0, fontSize: `${14 * state.scale}px`, lineHeight: `${20 * state.scale}px`, overflowWrap: 'anywhere'}}>{state.text}</p>
            </>}
          </DialogContent>
          <DialogActions>
            <button id="child-opener" type="button" onClick={() => setChild(true)}>Review child</button>
            <button id="close" type="button" onClick={() => {log('close-action');setState((old) => ({...old, open: false}));}}>Close</button>
          </DialogActions>
          <Dialog open={child} onClose={() => setChild(false)} role="dialog" data-testid="child-popup">
            <DialogTitle>Discard changes?</DialogTitle>
            <DialogContent><DialogContentText data-testid="child-description">The collection has unsaved changes.</DialogContentText></DialogContent>
            <DialogActions><button id="child-close" onClick={() => setChild(false)}>Keep editing</button></DialogActions>
          </Dialog>
        </Dialog>
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
