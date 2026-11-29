import { useRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { IconButton } from '@flaut-travel/react-md3e/icon-button';
import type { IconButtonProps } from '@flaut-travel/react-md3e/icon-button';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

const events: { id: string; type: string; detail: number }[] = [];
const star = <svg viewBox="0 0 24 24" focusable="false"><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" /></svg>;
function ForwardedIconButton(props: IconButtonProps) { return <IconButton {...props} />; }
function ForwardedNativeButton(props: ComponentPropsWithRef<'button'>) { return <button {...props} />; }

function App() {
  const iconRef = useRef<HTMLButtonElement>(null);
  const nativeRef = useRef<HTMLButtonElement>(null);
  const click = (id: string) => (event: React.MouseEvent<HTMLButtonElement>) => events.push({ id, type: event.type, detail: event.detail });
  Object.assign(window, { nativeContract: { events, iconRef, nativeRef, reset: () => events.splice(0) } });

  return <ThemeProvider id="native-scope" data-harness-version="native-contract-1" style={{ padding: 24, fontFamily: 'sans-serif' }}>
    <h1>Ordinary hidden=true: same native contract</h1>
    <p>Only library default styles apply to IconButton; no caller display override.</p>
    <button id="start" type="button">Start keyboard control</button>
    <section><h2>Equivalent intrinsic native controls</h2>
      <button id="bare-visible" type="button" onClick={click('bare-visible')}>Visible native</button>
      <button id="bare-hidden" type="button" hidden onClick={click('bare-hidden')}>Hidden native</button>
      <ForwardedNativeButton id="forwarded-native-hidden" type="button" ref={nativeRef} hidden onClick={click('forwarded-native-hidden')}>Hidden forwarded native</ForwardedNativeButton>
    </section>
    <section><h2>Public IconButton controls</h2>
      <IconButton id="icon-visible" aria-label="Visible icon action" onClick={click('icon-visible')}>{star}</IconButton>
      <IconButton id="icon-hidden" hidden aria-label="Hidden icon action" onClick={click('icon-hidden')}>{star}</IconButton>
      <ForwardedIconButton id="forwarded-icon-hidden" hidden ref={iconRef} aria-label="Hidden forwarded icon action" onClick={click('forwarded-icon-hidden')}>{star}</ForwardedIconButton>
      <IconButton id="icon-disabled" disabled aria-label="Disabled native icon action" onClick={click('icon-disabled')}>{star}</IconButton>
    </section>
    <button id="end" type="button">End keyboard control</button>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
