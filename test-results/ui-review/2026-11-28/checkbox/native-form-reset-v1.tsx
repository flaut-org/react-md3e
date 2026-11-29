import { createRoot } from 'react-dom/client';
import { Checkbox, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';

const events: unknown[] = [];
(window as any).qaReset = { events };

function App() {
  return <ThemeProvider data-harness-version="checkbox-native-reset-v1">
    <style>{`body{font:16px Roboto,Arial,sans-serif;margin:24px}main{max-width:720px;padding:20px;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface)}label{display:flex;align-items:center;gap:12px;min-height:60px}button{padding:12px;font:inherit}input[type=checkbox]{margin:16px}h1{font-size:24px}`}</style>
    <main><h1>Uncontrolled Checkbox native form reset</h1><p>Checkbox and bare input start unchecked/checked; actual clicks invert both pairs before native reset.</p>
      <form id="reset-form" onReset={(event) => events.push({ id:'form-reset', type:event.type, time:performance.now() })}>
        <label><Checkbox data-testid="custom-false" defaultChecked={false} name="custom-false" value="yes" onChange={(event,next) => events.push({ id:'custom-false', type:event.type, checked:next, native:event instanceof Event, time:performance.now() })} /><span>Checkbox defaultChecked=false</span></label>
        <label><input id="bare-false" type="checkbox" defaultChecked={false} name="bare-false" value="yes" onChange={(event) => events.push({ id:'bare-false', type:event.type, checked:event.currentTarget.checked, time:performance.now() })}/><span>Bare checkbox defaultChecked=false</span></label>
        <label><Checkbox data-testid="custom-true" defaultChecked name="custom-true" value="yes" onChange={(event,next) => events.push({ id:'custom-true', type:event.type, checked:next, native:event instanceof Event, time:performance.now() })} /><span>Checkbox defaultChecked=true</span></label>
        <label><input id="bare-true" type="checkbox" defaultChecked name="bare-true" value="yes" onChange={(event) => events.push({ id:'bare-true', type:event.type, checked:event.currentTarget.checked, time:performance.now() })}/><span>Bare checkbox defaultChecked=true</span></label>
        <button id="native-reset" type="reset">Native reset button</button>
      </form>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
