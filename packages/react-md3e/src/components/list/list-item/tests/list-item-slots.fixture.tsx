import { useState } from 'react';
import type { ComponentPropsWithRef, MouseEvent, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSlotComponent } from '../../../../internal/slots/render-slot-element';
import type { SlotProps } from '../../../../internal/slots/slots.types';
import { ThemeProvider } from '../../../../theme/theme-provider/theme-provider.component';
import { List } from '../../list.component';
import { ListItem } from '../list-item.component';

interface Evidence {
  events: string[];
  nodes: Record<string, HTMLElement | null>;
  cleanups: string[];
  prevent: boolean;
}

declare global {
  interface Window {
    listItemSlotEvidence: Evidence;
  }
}

window.listItemSlotEvidence = { events: [], nodes: {}, cleanups: [], prevent: false };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.listItemSlotEvidence.nodes[name] = node;

    return () => {
      window.listItemSlotEvidence.nodes[name] = null;
      window.listItemSlotEvidence.cleanups.push(name);
    };
  };
}

const refs = Object.fromEntries(
  ['root', 'action', 'legacy', 'panel', 'legacy-panel', 'ripple', 'indicator'].map((name) => [name, recordRef(name)]),
);

function NativeRow(props: ComponentPropsWithRef<'li'>) {
  return <li {...props} data-custom-row="" />;
}

function NativeAction(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} data-custom-action="" />;
}

function OwnAction({
  children,
  slotProps,
}: {
  readonly children?: ReactNode;
  readonly slotProps?: { readonly root?: SlotProps<'button'> };
}) {
  return (
    <button type="button" {...slotProps?.root} data-own-action="">
      {children}
    </button>
  );
}

registerSlotComponent(OwnAction, 'root');

function Fixture() {
  const [value, setValue] = useState('fr');
  const [mounted, setMounted] = useState(true);

  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { style: { padding: 16 } } }}>
      <main style={{ maxWidth: 440 }}>
        <h1>ListItem slots</h1>
        <h2>Static content</h2>
        <List slotProps={{ root: { 'aria-label': 'Static trips', 'dir': 'rtl' } }}>
          <ListItem
            primary="A very long Lisbon journey name that wraps onto several lines in this narrow parent"
            secondary="Supporting content remains readable and can grow"
            overline="Saved journey"
            leading="L"
            trailing="Soon"
            divider
            slotProps={{
              root: { id: 'static-row', className: 'consumer-row', style: { outlineOffset: 4 } },
              primary: { 'data-part': 'primary' },
              secondary: { 'data-part': 'secondary' },
              overline: { 'data-part': 'overline' },
              leading: { 'data-part': 'leading', 'aria-hidden': false },
              trailing: { 'data-part': 'trailing' },
              content: { 'data-part': 'content' },
            }}
          />
        </List>
        <h2>Selection</h2>
        <button type="button">Before selection</button>
        <List
          selectionMode="single"
          value={value}
          onValueChange={(next) => {
            window.listItemSlotEvidence.events.push(`select:${next}`);
            setValue(next);
          }}
          slotProps={{ root: { 'aria-label': 'Languages' } }}
        >
          {['en', 'disabled', 'fr'].map((item) => (
            <ListItem
              key={item}
              value={item}
              primary={{ en: 'English', disabled: 'Unavailable', fr: 'Français' }[item]}
              disabled={item === 'disabled'}
              slots={{ root: NativeRow, action: OwnAction }}
              slotProps={{
                root: (state) => ({ 'data-selected-owner': state.selected }),
                action: (state) => ({
                  'aria-label': item === 'fr' ? 'Français option' : undefined,
                  'data-selected-owner': state.selected,
                  'aria-selected': !state.selected,
                  'role': 'menuitem',
                  'tabIndex': 9,
                  'onClick': (event: MouseEvent<HTMLButtonElement>) => {
                    window.listItemSlotEvidence.events.push(`option:${item}`);

                    if (window.listItemSlotEvidence.prevent) {
                      event.preventDefault();
                    }
                  },
                }),
                selectionIndicator: (state) => ({
                  'ref': item === 'en' ? refs.indicator : undefined,
                  'data-selected-owner': state.selected,
                  'data-selected': !state.selected,
                  'aria-hidden': false,
                }),
              }}
            />
          ))}
        </List>
        <button type="button">After selection</button>
        <h2>Independent actions</h2>
        <List slotProps={{ root: { 'aria-label': 'Actions' } }}>
          {mounted && (
            <ListItem
              primary="Open trip"
              action={{
                ref: refs.legacy,
                onClick: () => window.listItemSlotEvidence.events.push('legacy-action'),
                className: 'legacy-action',
              }}
              leadingAction={
                <button type="button" onClick={() => window.listItemSlotEvidence.events.push('leading')}>
                  Keep
                </button>
              }
              trailingAction={
                <button type="button" onClick={() => window.listItemSlotEvidence.events.push('trailing')}>
                  Save
                </button>
              }
              slots={{ root: NativeRow, action: NativeAction }}
              slotProps={{
                root: {
                  id: 'action-row',
                  ref: refs.root,
                  onClick: () => window.listItemSlotEvidence.events.push('root-bubble'),
                },
                action: {
                  'ref': refs.action,
                  'className': 'consumer-action',
                  'aria-label': 'Open trip primary',
                  'onClick': () => window.listItemSlotEvidence.events.push('slot-action'),
                },
                leadingAction: { 'data-part': 'leading-action' },
                secondaryAction: { 'data-part': 'secondary-action' },
                actionRow: { 'data-part': 'action-row' },
                ripple: { 'ref': refs.ripple, 'data-part': 'ripple' },
              }}
            />
          )}
          <ListItem
            primary="Disabled link"
            action={{ href: '#destination' }}
            disabled
            slotProps={{ action: { 'href': '#hostile', 'tabIndex': 0, 'aria-disabled': false } }}
          />
          <ListItem
            primary="Folder"
            slots={{ root: NativeRow }}
            expansion={{
              content: <button type="button">Nested action</button>,
              keepMounted: true,
              panelProps: { id: 'legacy-panel', ref: refs['legacy-panel'], className: 'legacy-panel' },
            }}
            slotProps={{
              root: (state) => ({ 'id': 'folder-row', 'data-expanded-owner': state.expanded }),
              action: (state) => ({ 'data-expanded-owner': state.expanded }),
              expansionPanel: {
                'id': 'slot-panel',
                'ref': refs.panel,
                'className': 'consumer-panel',
                'inert': false,
                'aria-hidden': false,
              },
              expansionContent: { 'data-part': 'expansion-content' },
              expansionIndicator: { 'data-part': 'expansion-indicator', 'aria-hidden': false },
            }}
          />
        </List>
        <List selectionMode="single" defaultValue="locked" slotProps={{ root: { 'aria-label': 'Unavailable choice' } }}>
          <ListItem
            value="locked"
            primary="Locked selection"
            disabled
            readOnly
            slotProps={{ root: { id: 'locked-row' } }}
          />
        </List>
        <button type="button" onClick={() => setMounted((next) => !next)}>
          Toggle action row
        </button>
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(<Fixture />);
