import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ExtendedFab, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

function App() {
  const [hidden, setHidden] = useState(true);
  const [events, setEvents] = useState<string[]>([]);
  const log = (id: string) => setEvents((prior) => [...prior, id]);

  return <ThemeProvider colorScheme="light"><main data-harness-version="native-contract-1" style={{ padding:32, fontFamily:'Roboto, sans-serif' }}>
    <h1>ExtendedFab ordinary native hidden comparison</h1>
    <button id="start">Start sequential focus</button>{' '}
    <button id="toggle-hidden" onClick={() => setHidden((value) => !value)}>Toggle ordinary hidden</button>
    <p>Default component styles only; no CSS display/visibility overrides.</p>
    <fieldset><legend>Native button controls</legend>
      <button id="bare-visible-button" onClick={() => log('bare-visible-button')}>Bare visible button</button>{' '}
      <ExtendedFab id="library-visible-button" onClick={() => log('library-visible-button')}>Visible action</ExtendedFab>{' '}
      <button id="bare-hidden-button" hidden={hidden} onClick={() => log('bare-hidden-button')}>Bare hidden button</button>{' '}
      <ExtendedFab id="library-hidden-button" hidden={hidden} onClick={() => log('library-hidden-button')}>Hidden action</ExtendedFab>
    </fieldset>
    <fieldset><legend>Native anchor controls</legend>
      <a id="bare-visible-link" href="#destination" onClick={(event) => {event.preventDefault();log('bare-visible-link');}}>Bare visible link</a>{' '}
      <ExtendedFab id="library-visible-link" href="#destination" onClick={(event) => {event.preventDefault();log('library-visible-link');}}>Visible destination</ExtendedFab>{' '}
      <a id="bare-hidden-link" hidden={hidden} href="#destination" onClick={(event) => {event.preventDefault();log('bare-hidden-link');}}>Bare hidden link</a>{' '}
      <ExtendedFab id="library-hidden-link" hidden={hidden} href="#destination" onClick={(event) => {event.preventDefault();log('library-hidden-link');}}>Hidden destination</ExtendedFab>
    </fieldset>
    <button id="after">After controls</button>
    <pre id="events">{events.join('\n')}</pre>
    <p id="destination">Destination marker</p>
  </main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
