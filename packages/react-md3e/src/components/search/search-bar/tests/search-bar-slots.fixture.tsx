import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { SearchBar } from '../search-bar.component';
import { Button } from '../../../button/button.component';
import { Surface } from '../../../surface/surface.component';
import { ThemeProvider } from '../../../../theme/theme-provider/theme-provider.component';

declare global {
  interface Window {
    searchBarSlotEvidence: {
      events: string[];
      nodes: Record<string, HTMLElement | null>;
      canceled: boolean;
      cancelRoot: boolean;
      cancelEnter: boolean;
      vetoSearch: boolean;
    };
  }
}

window.searchBarSlotEvidence = {
  events: [],
  nodes: {},
  canceled: false,
  cancelRoot: false,
  cancelEnter: false,
  vetoSearch: false,
};

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.searchBarSlotEvidence.nodes[name] = node;

    return () => {
      window.searchBarSlotEvidence.nodes[name] = null;
    };
  };
}

const rootRef = recordRef('root');
const inputRef = recordRef('input');
const legacyInputRef = recordRef('legacyInput');
const clearRef = recordRef('clear');

function ForwardingInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} data-custom-searchbar-input="" />;
}

function Fixture() {
  const [visible, setVisible] = useState(true);

  return (
    <ThemeProvider slotProps={{ root: { style: { padding: 24, minHeight: '100vh' } } }}>
      <h1>SearchBar slots</h1>
      <form
        id="standalone-slot-form"
        onSubmit={(event) => {
          event.preventDefault();
          window.searchBarSlotEvidence.events.push('submit');
        }}
      >
        <button type="submit">Submit query</button>
        <button type="reset">Reset query</button>
      </form>
      <button type="button" onClick={() => setVisible((previous) => !previous)}>
        Toggle standalone
      </button>
      {visible && (
        <SearchBar
          label="Standalone destinations"
          placeholder="Choose a destination"
          defaultValue="Paris"
          name="destination"
          form="standalone-slot-form"
          clearText="Clear destinations"
          trailing={<span>Travel</span>}
          inputRef={legacyInputRef}
          inputProps={{
            'id': 'legacy-query',
            'title': 'Legacy query title',
            'className': 'legacy-query-class',
            'style': { textAlign: 'start' },
            'aria-describedby': 'search-bar-help',
            'onKeyDown': () => window.searchBarSlotEvidence.events.push('legacy-key'),
          }}
          onChange={(_event, next, reason) => window.searchBarSlotEvidence.events.push(`change:${reason}:${next}`)}
          onSearch={(_event, query) => {
            window.searchBarSlotEvidence.events.push(`search:${query}`);

            return !window.searchBarSlotEvidence.vetoSearch;
          }}
          slots={{ root: Surface, input: ForwardingInput, leading: 'span', trailing: 'span', clearButton: Button }}
          slotProps={{
            root: (state) => ({
              'id': 'standalone-bar',
              'ref': rootRef,
              'className': 'slot-bar-class',
              'data-testid': 'standalone-bar',
              'data-query': state.value,
              'data-owner-disabled': state.disabled,
              'style': { display: 'flex', outlineOffset: 3 },
              'onClick': (event) => {
                window.searchBarSlotEvidence.events.push('root-click');

                if (window.searchBarSlotEvidence.cancelRoot) {
                  event.preventDefault();
                }
              },
            }),
            input: {
              'ref': inputRef,
              'id': 'slot-query',
              'title': 'Slot query title',
              'className': 'slot-query-class',
              'style': { letterSpacing: '0.5px' },
              'data-testid': 'standalone-query',
              'type': 'password',
              'role': 'combobox',
              'value': 'Incorrect query',
              'defaultValue': 'Incorrect default',
              'name': 'incorrect-name',
              'form': 'incorrect-form',
              'placeholder': 'Incorrect placeholder',
              'disabled': true,
              'readOnly': true,
              'onChange': () => window.searchBarSlotEvidence.events.push('slot-change'),
              'onKeyDown': (event) => {
                window.searchBarSlotEvidence.events.push('slot-key');

                if (window.searchBarSlotEvidence.cancelEnter && event.key === 'Enter') {
                  event.preventDefault();
                }
              },
            },
            leading: { 'data-testid': 'standalone-leading' },
            trailing: { 'data-testid': 'standalone-trailing' },
            clearButton: (state) => ({
              'ref': clearRef,
              'type': 'submit',
              'data-testid': 'standalone-clear',
              'data-query': state.value,
              'onClick': (event) => {
                window.searchBarSlotEvidence.events.push('slot-clear');

                if (window.searchBarSlotEvidence.canceled) {
                  event.preventDefault();
                }
              },
            }),
          }}
        />
      )}
      <p id="search-bar-help">Find a destination.</p>
      <SearchBar
        label="Controlled query"
        value="Fixed"
        onChange={(_event, next) => window.searchBarSlotEvidence.events.push(`controlled:${next}`)}
        slotProps={{ input: { 'data-testid': 'controlled-query' } }}
      />
      <SearchBar label="Read-only query" defaultValue="Read only" readOnly />
      <SearchBar label="Disabled query" defaultValue="Unavailable" disabled />
      <SearchBar label="No clear query" defaultValue="Retained" disableClearable />
      <section data-testid="customization-scope">
        <SearchBar
          label="Token query"
          defaultValue="Rome"
          trailing={<span>Travel</span>}
          slotProps={{
            root: { 'data-testid': 'token-bar', 'className': 'token-bar-class' },
            input: { 'data-testid': 'token-input', 'className': 'token-input-class' },
            leading: { 'data-testid': 'token-leading' },
            trailing: { 'data-testid': 'token-trailing' },
            clearButton: { 'data-testid': 'token-clear' },
          }}
        />
        <section data-testid="nested-customization-scope">
          <SearchBar
            label="Nested token query"
            leading={null}
            disableClearable
            slotProps={{ root: { 'data-testid': 'nested-token-bar' }, input: { 'data-testid': 'nested-token-input' } }}
          />
        </section>
      </section>
      <div data-testid="narrow-container" style={{ width: 280 }} dir="rtl">
        <SearchBar
          label="وجهة السفر"
          defaultValue="روما"
          fullWidth
          trailing={<span>وجهة</span>}
          slotProps={{
            root: { 'data-testid': 'narrow-bar' },
            input: { 'data-testid': 'narrow-query' },
            leading: { 'data-testid': 'narrow-leading' },
            trailing: { 'data-testid': 'narrow-trailing' },
            clearButton: { 'data-testid': 'narrow-clear' },
          }}
        />
      </div>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('SearchBar slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
