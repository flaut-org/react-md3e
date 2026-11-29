import React from 'react';
import { createRoot } from 'react-dom/client';
import { SplitButton, MenuItem, ThemeProvider } from '@flaut-travel/react-md3e';
import type { SplitButtonProps, SplitButtonActionProps, SplitButtonMenuButtonProps } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

type Expect<T extends true> = T;
type NoRootComponent = Expect<'component' extends keyof SplitButtonProps ? false : true>;
type NoPrimaryComponent = Expect<'component' extends keyof SplitButtonActionProps ? false : true>;
type NoTrailingComponent = Expect<'component' extends keyof SplitButtonMenuButtonProps ? false : true>;
type RootHiddenAccepted = Expect<'hidden' extends keyof SplitButtonProps ? true : false>;
type PrimaryHiddenAccepted = Expect<'hidden' extends keyof SplitButtonActionProps ? true : false>;
type TrailingHiddenAccepted = Expect<'hidden' extends keyof SplitButtonMenuButtonProps ? true : false>;

const cases = [
  { id: 'visible', title: 'Visible baseline', props: {} },
  { id: 'root-hidden', title: 'Native hidden on SplitButton group', props: { hidden: true } },
  { id: 'primary-hidden', title: 'Native hidden on primary action', props: { buttonProps: { hidden: true } } },
  { id: 'trailing-hidden', title: 'Native hidden on trailing action', props: { menuButtonProps: { hidden: true } } },
  { id: 'disabled', title: 'Native disabled baseline', props: { disabled: true } },
] satisfies Array<{ id: string; title: string; props: Partial<SplitButtonProps> }>;

window.__nativeContract = { version: 'native-contract-v1', events: [], refs: {} };
const log = (type, id) => window.__nativeContract.events.push({ type, id, time: performance.now() });

createRoot(document.getElementById('root')).render(
  <main data-harness-version="native-contract-v1">
    <ThemeProvider colorScheme="light">
      <h1>SplitButton native hidden contract</h1>
      <p>Built public package; default component styles; no display overrides.</p>
      <section><h2>Bare native controls</h2><div className="row"><div id="bare-hidden-div" hidden>Bare hidden div</div><button id="bare-hidden-button" hidden>Bare hidden button</button><button id="bare-visible-button">Bare visible button</button></div></section>
      {cases.map(({ id, title, props }) => <section data-case={id} key={id}>
        <h2>{title}</h2>
        <div className="row">
          <button id={'before-' + id} onClick={() => log('before', id)}>Before {id}</button>
          <SplitButton {...props} data-testid={id} ref={node => { window.__nativeContract.refs[id + '-group'] = node?.tagName; }} onClick={() => log('primary', id)} buttonProps={{ ...props.buttonProps, ref: node => { window.__nativeContract.refs[id + '-primary'] = node?.tagName; } }} menuButtonProps={{ ...props.menuButtonProps, ref: node => { window.__nativeContract.refs[id + '-trailing'] = node?.tagName; } }} menuButtonLabel={'More ' + id + ' options'} onOpenChange={open => log(open ? 'open' : 'close', id)} menu={<MenuItem onClick={() => log('menu-item', id)}>Alternative {id}</MenuItem>}>Send {id}</SplitButton>
          <button id={'after-' + id} onClick={() => log('after', id)}>After {id}</button>
        </div>
      </section>)}
      <output>Native observations are saved by native-contract-control.mjs.</output>
    </ThemeProvider>
  </main>,
);
