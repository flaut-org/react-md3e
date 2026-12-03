import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Button } from '../../button/button.component';
import { Surface } from '../../surface/surface.component';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { Search } from '../search.component';

interface SearchSlotEvidence {
  readonly events: string[];
  readonly nodes: Record<string, HTMLElement | null>;
  vetoClose: boolean;
  cancelKeys: boolean;
}

declare global {
  interface Window {
    searchSlotEvidence: SearchSlotEvidence;
  }
}

window.searchSlotEvidence = { events: [], nodes: {}, vetoClose: false, cancelKeys: false };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.searchSlotEvidence.nodes[name] = node;

    return () => {
      window.searchSlotEvidence.nodes[name] = null;
    };
  };
}

const rootRef = recordRef('root');
const inputRef = recordRef('input');
const legacyInputRef = recordRef('legacyInput');
const barRef = recordRef('bar');
const viewInputRef = recordRef('viewInput');
const legacyViewInputRef = recordRef('legacyViewInput');
const paperRef = recordRef('paper');
const legacyPaperRef = recordRef('legacyPaper');
const portalRef = recordRef('portal');
const resultsRef = recordRef('results');

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-search-part="" />;
}

function ForwardingInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} data-custom-search-input="" />;
}

function Fixture() {
  const [query, setQuery] = useState('Paris');

  return (
    <ThemeProvider slotProps={{ root: { style: { padding: 24, minHeight: '100vh' } } }}>
      <h1>Search slots</h1>
      <form
        id="search-slot-form"
        onSubmit={(event) => {
          event.preventDefault();
          window.searchSlotEvidence.events.push('submit');
        }}
      >
        <Search
          label="Slotted destinations"
          layout="docked"
          name="destination"
          value={query}
          onChange={(_event, next, reason) => {
            setQuery(next);
            window.searchSlotEvidence.events.push(`change:${reason}:${next}`);
          }}
          onSearch={() => {
            window.searchSlotEvidence.events.push('search');
          }}
          onOpenChange={(next) => {
            window.searchSlotEvidence.events.push(`open:${next}`);
          }}
          onClose={(_event, reason) => {
            window.searchSlotEvidence.events.push(`close:${reason}`);

            return !window.searchSlotEvidence.vetoClose;
          }}
          inputRef={legacyInputRef}
          viewInputRef={legacyViewInputRef}
          inputProps={{
            'title': 'Legacy input title',
            'className': 'legacy-input-class',
            'aria-describedby': 'search-slot-help',
            'onKeyDown': () => window.searchSlotEvidence.events.push('legacy-input-key'),
          }}
          viewProps={{
            'id': 'legacy-search-paper',
            'ref': legacyPaperRef,
            'className': 'legacy-paper-class',
            'aria-describedby': 'search-slot-help',
            'title': 'Legacy paper title',
            'onClick': () => window.searchSlotEvidence.events.push('legacy-paper-click'),
          }}
          slots={{
            root: Surface,
            anchor: ForwardingPart,
            bar: ForwardingPart,
            input: ForwardingInput,
            leading: 'span',
            trailing: 'span',
            clearButton: Button,
            portal: ForwardingPart,
            backdrop: ForwardingPart,
            paper: ForwardingPart,
            header: ForwardingPart,
            viewBar: ForwardingPart,
            viewInput: ForwardingInput,
            viewLeading: 'span',
            viewTrailing: 'span',
            viewClearButton: Button,
            backButton: Button,
            viewActions: 'span',
            results: ForwardingPart,
            resultsContent: ForwardingPart,
            status: 'p',
          }}
          slotProps={{
            root: (state) => ({
              'id': 'search-slot-root',
              'ref': rootRef,
              'data-testid': 'search-slot-root',
              'data-owner-open': state.open,
              'data-owner-query': state.value,
              'className': 'slot-root-class',
              'style': { outlineOffset: 3 },
            }),
            anchor: { 'data-testid': 'search-slot-anchor' },
            bar: { 'ref': barRef, 'data-testid': 'search-slot-bar', 'className': 'slot-bar-class' },
            input: {
              'ref': inputRef,
              'title': 'Slot input title',
              'data-testid': 'search-slot-input',
              'className': 'slot-input-class',
              'role': 'combobox',
              'type': 'password',
              'name': 'incorrect-query',
              'aria-haspopup': 'listbox',
              'aria-controls': 'incorrect-paper',
              'aria-expanded': false,
            },
            leading: { 'data-testid': 'search-slot-leading' },
            trailing: { 'data-testid': 'search-slot-trailing' },
            clearButton: { 'data-testid': 'search-slot-clear' },
            portal: { 'ref': portalRef, 'data-testid': 'search-slot-portal' },
            backdrop: { 'data-testid': 'search-slot-backdrop' },
            paper: (state) => ({
              'ref': paperRef,
              'id': 'search-slot-paper',
              'data-testid': 'search-slot-paper',
              'data-owner-open': state.open,
              'data-layout': 'incorrect-layout',
              'data-md3-search-view': 'incorrect-marker',
              'className': 'slot-paper-class',
              'style': { outlineOffset: 4 },
              'title': 'Slot paper title',
              'role': 'presentation',
              'aria-modal': false,
              'aria-label': 'Incorrect paper label',
              'onClick': () => window.searchSlotEvidence.events.push('slot-paper-click'),
            }),
            header: { 'data-testid': 'search-slot-header' },
            viewBar: { 'data-testid': 'search-slot-view-bar' },
            viewInput: {
              'ref': viewInputRef,
              'title': 'View input title',
              'data-testid': 'search-slot-view-input',
              'className': 'slot-view-input-class',
              'id': 'incorrect-view-query',
              'onKeyDown': (event) => {
                window.searchSlotEvidence.events.push('view-slot-key');

                if (window.searchSlotEvidence.cancelKeys) {
                  event.preventDefault();
                }
              },
            },
            viewLeading: { 'data-testid': 'search-slot-view-leading' },
            viewTrailing: { 'data-testid': 'search-slot-view-trailing' },
            viewClearButton: { 'data-testid': 'search-slot-view-clear' },
            backButton: { 'data-testid': 'search-slot-back' },
            viewActions: { 'data-testid': 'search-slot-view-actions' },
            results: { 'data-testid': 'search-slot-results' },
            resultsContent: { 'ref': resultsRef, 'data-testid': 'search-slot-content', 'role': 'listbox' },
            status: { 'data-testid': 'search-slot-status' },
          }}
          trailing={<span>Travel</span>}
          viewTrailing={<span>Destinations</span>}
          statusText="Two destinations"
        >
          <button type="button">Paris result</button>
          <button type="button">Rome result</button>
        </Search>
      </form>
      <p id="search-slot-help">Find a destination.</p>
      <Search
        label="Loading destinations"
        loading
        keepMounted
        loadingText="Finding places…"
        emptyText="No places"
        slots={{ loadingIndicator: 'div', empty: 'p', status: 'span' }}
        slotProps={{
          root: { dir: 'rtl' },
          input: { 'data-testid': 'loading-search-input' },
          loadingIndicator: { 'data-testid': 'search-slot-loading', 'role': 'presentation' },
          empty: { 'data-testid': 'search-slot-empty' },
          status: { 'data-testid': 'search-slot-loading-status', 'role': 'presentation' },
        }}
      />
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Search slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
