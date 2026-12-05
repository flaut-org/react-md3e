import { useState } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { ListItem } from '../list-item/list-item.component';
import { List } from '../list.component';

interface ListSlotEvidence {
  readonly events: string[];
  readonly nodes: Record<string, HTMLUListElement | null>;
  readonly cleanups: string[];
  preventTypeahead: boolean;
}

declare global {
  interface Window {
    listSlotEvidence: ListSlotEvidence;
  }
}

window.listSlotEvidence = { events: [], nodes: {}, cleanups: [], preventTypeahead: false };

function recordRef(name: string) {
  return (node: HTMLUListElement | null) => {
    window.listSlotEvidence.nodes[name] = node;

    return () => {
      window.listSlotEvidence.nodes[name] = null;
      window.listSlotEvidence.cleanups.push(name);
    };
  };
}

const rootRef = recordRef('custom');
const ownRootRef = recordRef('registered');

function ForwardingRoot(props: ComponentPropsWithRef<'ul'>) {
  return <ul {...props} data-forwarded-list-root="" />;
}

function OwnRoot({
  children,
  slotProps,
}: {
  readonly children?: ReactNode;
  readonly slotProps?: { readonly root?: SlotProps<'ul'> };
}) {
  return (
    <ul {...slotProps?.root} data-own-list-root="">
      {children}
    </ul>
  );
}

registerSlotComponent(OwnRoot, 'root');

function Fixture() {
  const [language, setLanguage] = useState('fr');
  const [mounted, setMounted] = useState(true);

  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { style: { padding: 24, minHeight: '100vh' } } }}>
      <main style={{ maxWidth: 440 }}>
        <h1>List slots</h1>
        <h2>Controlled custom root</h2>
        <button type="button">Before custom list</button>
        {mounted && (
          <List
            selectionMode="single"
            value={language}
            onValueChange={(value) => {
              window.listSlotEvidence.events.push(`single:${value}`);
              setLanguage(value);
            }}
            slots={{ root: ForwardingRoot }}
            slotProps={{
              root: (state) => ({
                'id': 'custom-list',
                'aria-label': 'Languages',
                'role': 'menu',
                'aria-multiselectable': true,
                'aria-orientation': 'horizontal',
                'aria-disabled': true,
                'className': 'consumer-list-root',
                'style': { outlineOffset: 5 },
                'data-md3-list': 'wrong',
                'data-variant': 'wrong',
                'data-owner-state': `${state.selectionMode}:${state.variant}:${state.selectionIndicator}`,
                'ref': rootRef,
                'onKeyDown': (event) => {
                  window.listSlotEvidence.events.push(`key:${event.key}`);

                  if (window.listSlotEvidence.preventTypeahead && event.key === 'f') {
                    event.preventDefault();
                  }
                },
                'onBlur': () => window.listSlotEvidence.events.push('root-blur'),
              }),
            }}
          >
            <ListItem value="en" primary="English" />
            <ListItem value="de" primary="Deutsch" disabled />
            <ListItem value="es" primary="Español" />
            <ListItem value="fr" primary="Français" />
          </List>
        )}
        <button type="button">After custom list</button>
        <output aria-label="Selected language">{language}</output>
        <h2>Registered root</h2>
        <List
          selectionMode="multiple"
          defaultValue={['nature']}
          slots={{ root: OwnRoot }}
          onValueChange={(values) => window.listSlotEvidence.events.push(`multiple:${values.join(',')}`)}
          slotProps={{ root: { 'aria-label': 'Interests', 'ref': ownRootRef, 'data-testid': 'registered-list' } }}
        >
          <ListItem value="nature" primary="Nature" />
          <ListItem value="food" primary="Food" />
          <ListItem value="museums" primary="Museums" />
        </List>
        <h2>Unavailable changes</h2>
        <List
          selectionMode="single"
          defaultValue="en"
          readOnly
          slots={{ root: ForwardingRoot }}
          onValueChange={(value) => window.listSlotEvidence.events.push(`readonly:${value}`)}
          slotProps={{ root: { 'aria-label': 'Read-only languages', 'aria-readonly': false } }}
        >
          <ListItem value="en" primary="English" />
          <ListItem value="fr" primary="Français" />
        </List>
        <List
          selectionMode="single"
          defaultValue="en"
          disabled
          slotProps={{ root: { 'aria-label': 'Disabled languages', 'aria-disabled': false } }}
          onValueChange={(value) => window.listSlotEvidence.events.push(`disabled:${value}`)}
        >
          <ListItem value="en" primary="English" />
          <ListItem value="fr" primary="Français" />
        </List>
        <List
          selectionMode="single"
          value="en"
          slotProps={{ root: { 'aria-label': 'Fixed languages' } }}
          onValueChange={(value) => window.listSlotEvidence.events.push(`fixed:${value}`)}
        >
          <ListItem value="en" primary="English" />
          <ListItem value="fr" primary="Français" />
        </List>
        <h2>Static RTL standard root</h2>
        <List
          variant="standard"
          slots={{ root: ForwardingRoot }}
          slotProps={{ root: { 'dir': 'rtl', 'aria-label': 'Static trips' } }}
        >
          <ListItem
            primary="A longer label that can wrap within a narrow list without losing readable content"
            secondary="Supporting travel details"
          />
          <ListItem primary="Another trip" />
        </List>
        <section id="list-token-scope" aria-label="List customization controls">
          <h2>CSS customization</h2>
          <List slotProps={{ root: { 'id': 'css-segmented-list', 'aria-label': 'Segmented customization' } }}>
            <ListItem primary="First segment" />
            <ListItem primary="Middle segment" />
            <ListItem primary="Last segment" />
          </List>
          <List
            variant="standard"
            disablePadding
            slotProps={{ root: { 'id': 'css-standard-list', 'aria-label': 'Standard customization' } }}
          >
            <ListItem primary="First standard row" />
            <ListItem primary="Last standard row" />
          </List>
          <List slotProps={{ root: { 'id': 'css-expansion-list', 'aria-label': 'Expandable customization' } }}>
            <ListItem
              primary="Expandable segment"
              expansion={{ defaultOpen: true, content: <p>Expanded travel details</p> }}
            />
          </List>
        </section>
        <button type="button" onClick={() => setMounted((current) => !current)}>
          Toggle custom list
        </button>
      </main>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('List slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
