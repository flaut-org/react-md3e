import React from 'react';
import { createRoot } from 'react-dom/client';
import { TextField, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const SOURCE_MARKER = 'TF-CACHE-20261128-01';
const query = new URLSearchParams(location.search);
const direction = query.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const scale = query.get('scale') === '2' ? 2 : 1;
const scheme = query.get('scheme') === 'dark' ? 'dark' : 'light';
const prefix = 'https://';
const label = 'Website address';
const width = 280;

document.documentElement.style.fontSize = `${16 * scale}px`;
document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';
window.auditFreshness = { sourceMarker: SOURCE_MARKER, direction, scale, scheme, prefix, label, width };

function App() {
  return (
    <ThemeProvider colorScheme={scheme} dir={direction} style={{ padding: 16, minHeight: '100vh', boxSizing: 'border-box' }}>
      <main data-audit-source-marker={SOURCE_MARKER} data-prefix={prefix} data-root-scale={scale} data-field-width={width}>
        <h1 style={{ fontSize: '1rem' }}>TextField freshness control</h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
          {['outlined', 'filled'].map((variant) => (
            <section key={variant} data-audit-case={variant} style={{ width, maxWidth: '100%' }}>
              <TextField
                id={`fresh-${variant}`}
                variant={variant}
                label={label}
                InputProps={{ startAdornment: <span data-audit-prefix="text">{prefix}</span> }}
                helperText={`${variant}: text prefix`}
                fullWidth
              />
            </section>
          ))}
          <section data-audit-case="icon-control" style={{ width, maxWidth: '100%' }}>
            <TextField id="fresh-icon" label={label} InputProps={{ startAdornment: <svg width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg> }} helperText="24px icon control" fullWidth />
          </section>
        </div>
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
