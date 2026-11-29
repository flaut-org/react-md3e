import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DialogActions, ThemeProvider } from '@flaut-travel/react-md3e';
function App() {
  const [count, setCount] = useState(0);
  return <ThemeProvider data-hidden-comparison="v1" style={{ minHeight: '100vh', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)', fontFamily: 'Arial,sans-serif', padding: 24 }}><main><h1>Ordinary hidden prop: equivalent controls</h1><p>Both wrappers below receive hidden=true. Neither receives consumer display styles.</p><section style={{ border: '1px solid #888', marginBottom: 24 }}><h2 style={{ fontSize: 18, padding: '0 24px' }}>DialogActions hidden=true</h2><DialogActions hidden id="comparison-hidden"><button id="comparison-hidden-button" type="button" onClick={() => setCount(count + 1)}>Action intended to be hidden</button></DialogActions></section><section style={{ border: '1px solid #888' }}><h2 style={{ fontSize: 18, padding: '0 24px' }}>Bare div hidden=true</h2><div hidden id="comparison-bare"><button type="button">Equivalent native action</button></div></section><p id="comparison-click-count">Hidden action activations: {count}</p></main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
