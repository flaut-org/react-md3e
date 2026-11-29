import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TextField, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const marker = 'TF-SOURCE-20261129-01';
window.sourceDelta = { marker };
const icon = <svg width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg>;

function App() {
  const [error, setError] = useState(false);
  return <ThemeProvider style={{ padding: 16, minHeight: '100vh', boxSizing: 'border-box' }}>
    <main data-source-delta-marker={marker}>
      <h1>TextField source delta controls</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {['outlined', 'filled'].map((variant) => <section key={variant} data-delta-case={variant}>
          <TextField id={`icon-${variant}`} variant={variant} label="Decorative icons" InputProps={{ startAdornment: icon, endAdornment: icon }} helperText={`${variant} default 24px icons`} />
        </section>)}
      </div>
      <section data-delta-case="error" style={{ marginBlock: 32 }}>
        <TextField id="dynamic-error" label="Validation example" defaultValue="invalid" error={error} helperText={error ? 'Validation failed: enter a valid value' : 'Provide a valid value'} />
        <button id="set-error" type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => setError(true)}>Set external validation error without moving focus</button>
        <p id="reference-alert" role="alert">{error ? 'Native alert reference updated' : ''}</p>
      </section>
    </main>
  </ThemeProvider>;
}

document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';
createRoot(document.getElementById('root')).render(<App />);
