import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TextField, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const MARKER = 'TF-NATIVE-20261129-01';
window.auditNative = { marker: MARKER, events: [] };
const onChange = (id) => (event) => window.auditNative.events.push({ id, type: event.type, value: event.target.value });

function NativePair({ prefix, disabled = false, multiline = false, hidden = false }) {
  const Control = multiline ? 'textarea' : 'input';
  return <div data-pair={prefix} style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', marginBlock: 20 }}>
    <section data-case={`${prefix}-tf`}><TextField id={`${prefix}-tf`} label={`${prefix} TextField`} name={`${prefix}-tf`} multiline={multiline} rows={2} hidden={hidden} disabled={disabled} defaultValue={`${prefix}-initial`} onChange={onChange(`${prefix}-tf`)} helperText="Decorated root is not the native receiver" /></section>
    <section data-case={`${prefix}-bare`}><label htmlFor={`${prefix}-bare`}>{prefix} bare native</label><Control id={`${prefix}-bare`} name={`${prefix}-bare`} hidden={hidden} disabled={disabled} defaultValue={`${prefix}-initial`} onChange={onChange(`${prefix}-bare`)} rows={multiline ? 2 : undefined} /></section>
  </div>;
}

function App() {
  const [fieldsetDisabled, setFieldsetDisabled] = useState(true);
  return <ThemeProvider style={{ padding: 16, minHeight: '100vh', boxSizing: 'border-box' }}>
    <main data-native-marker={MARKER}>
      <h1>TextField native receiver controls</h1>
      <button id="before-hidden" type="button">Before hidden controls</button>
      <form id="native-form">
        <div id="hidden-cases">
          <NativePair prefix="hidden-input" hidden />
          <NativePair prefix="hidden-textarea" hidden multiline />
          <NativePair prefix="visible-input" />
        </div>
        <button id="after-hidden" type="button">After hidden controls</button>
        <button id="toggle-fieldset" type="button" onClick={() => setFieldsetDisabled(!fieldsetDisabled)}>Toggle fieldset disabled</button>
        <fieldset id="disabled-fieldset" disabled={fieldsetDisabled}>
          <legend id="first-legend">First legend exception <NativePair prefix="first-legend" /><NativePair prefix="first-legend-explicit" disabled /></legend>
          <NativePair prefix="fieldset-input" />
          <NativePair prefix="fieldset-textarea" multiline />
          <NativePair prefix="fieldset-explicit" disabled />
          <legend id="second-legend">Second legend, no exception <NativePair prefix="second-legend" /></legend>
        </fieldset>
        <button id="after-fieldset" type="button">After fieldset</button>
      </form>
    </main>
  </ThemeProvider>;
}

document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';
createRoot(document.getElementById('root')).render(<App />);
