import React from 'react';
import { createRoot } from 'react-dom/client';
import { TextField, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const marker = 'TF-ERROR-FOCUS-20261129-01';
window.errorFocusMarker = marker;
document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';
createRoot(document.getElementById('root')).render(
  <ThemeProvider style={{ padding: 16, minHeight: '100vh', boxSizing: 'border-box' }}>
    <main data-error-focus-marker={marker}>
      <h1>Focused error presentation</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        <TextField id="error-outlined" variant="outlined" label="Outlined error" defaultValue="invalid" error helperText="Known error" />
        <TextField id="error-filled" variant="filled" label="Filled error" defaultValue="invalid" error helperText="Known error" />
      </div>
      <button id="outside" type="button" style={{ marginBlock: 24 }}>Move focus outside</button>
    </main>
  </ThemeProvider>
);
