import { useState } from 'react';
import type { ComponentPropsWithRef, RefCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { Combobox } from '@base-ui/react/combobox';
import { Toolbar } from '@base-ui/react/toolbar';
import { renderSlotElement } from '../../../internal/slots/render-slot-element';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { Chip } from '../chip.component';
import { ChipSetContext } from '../contexts/chip-set.context';

declare global {
  interface Window {
    chipSlotEvidence: {
      events: string[];
      nodes: Record<string, HTMLElement | null>;
      states: string[];
    };
  }
}

window.chipSlotEvidence = { events: [], nodes: {}, states: [] };

function recordRef(name: string): RefCallback<HTMLElement> {
  return (node) => {
    window.chipSlotEvidence.nodes[name] = node;
  };
}

const rootRef = recordRef('root');
const actionRef = recordRef('action');
const labelRef = recordRef('label');
const iconRef = recordRef('icon');
const selectedIconRef = recordRef('selectedIcon');
const trailingIconRef = recordRef('trailingIcon');
const deleteButtonRef = recordRef('deleteButton');
const deleteIconRef = recordRef('deleteIcon');
const toolbarContext = { disabled: false };

function Root(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-forwarded-root="" />;
}

function Action(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} data-forwarded-action="" />;
}

function Label(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-forwarded-label="" />;
}

const icon = (
  <svg viewBox="0 0 24 24" focusable="false">
    <path d="M4 11h16v2H4z" />
  </svg>
);

function CustomFilter() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return <p>Custom filter removed</p>;
  }

  return (
    <Chip
      kind="filter"
      label="Custom nonstop"
      icon={icon}
      trailingIcon={icon}
      shape="expressive"
      onSelectedChange={(_event, selected) => {
        window.chipSlotEvidence.events.push(`selection:${selected}`);
      }}
      onDelete={() => {
        window.chipSlotEvidence.events.push('delete');
        setVisible(false);
      }}
      slots={{ root: Root, action: Action, label: Label, deleteButton: Action }}
      slotProps={{
        root: (state) => {
          window.chipSlotEvidence.states.push(`${state.kind}:${state.variant}:${state.shape}:${state.selected}`);

          return {
            'ref': rootRef,
            'data-testid': 'custom-filter',
            'data-owner-selected': state.selected,
            'data-kind': 'incorrect',
            'className': 'custom-root-class',
            'onKeyDown': () => window.chipSlotEvidence.events.push('root-key'),
          };
        },
        action: {
          'ref': actionRef,
          'className': 'custom-action-class',
          'aria-pressed': true,
          'onClick': () => window.chipSlotEvidence.events.push('primary'),
          'onKeyDown': () => window.chipSlotEvidence.events.push('action-key'),
        },
        label: { 'ref': labelRef, 'data-md3-chip-label': 'incorrect' },
        icon: { ref: iconRef },
        selectedIcon: { ref: selectedIconRef },
        trailingIcon: { 'ref': trailingIconRef, 'aria-hidden': false },
        deleteButton: { ref: deleteButtonRef, onClick: () => window.chipSlotEvidence.events.push('delete-slot') },
        deleteIcon: { 'ref': deleteIconRef, 'aria-hidden': false },
      }}
    />
  );
}

function ComboboxChip() {
  return (
    <Combobox.Root multiple defaultValue={['Paris']}>
      <Combobox.Chips>
        <Combobox.Value>
          {(values: string[]) =>
            values.map((value) => (
              <Combobox.Chip
                key={value}
                render={(nativeProps) =>
                  renderSlotElement(
                    <Chip
                      kind="input"
                      label={value}
                      removable
                      slots={{ deleteButton: Combobox.ChipRemove }}
                      slotProps={{ root: { 'data-testid': 'combobox-chip' } }}
                    />,
                    nativeProps,
                  )
                }
              />
            ))
          }
        </Combobox.Value>
        <Combobox.Input aria-label="Recipients" />
      </Combobox.Chips>
    </Combobox.Root>
  );
}

function Fixture() {
  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { style: { minHeight: '100vh', padding: 24 } } }}>
      <h1>Chip slots</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', paddingBlock: 16 }}>
        <CustomFilter />
        <Chip
          kind="filter"
          label="Controlled"
          selected={false}
          onSelectedChange={(_event, selected) => {
            window.chipSlotEvidence.events.push(`controlled:${selected}`);
          }}
        />
        <Chip
          kind="filter"
          label="Canceled selection"
          slotProps={{ action: { onClick: (event) => event.preventDefault() } }}
        />
        <Chip
          kind="input"
          label="Input action"
          slotProps={{ action: { onClick: () => window.chipSlotEvidence.events.push('input-action') } }}
        />
        <Chip
          kind="input"
          label="Canceled removal"
          onDelete={() => window.chipSlotEvidence.events.push('unexpected-delete')}
          slotProps={{ deleteButton: { onClick: (event) => event.preventDefault() } }}
        />
        <Chip
          kind="filter"
          label="Disabled"
          disabled
          onDelete={() => window.chipSlotEvidence.events.push('disabled-delete')}
          slotProps={{ action: { disabled: false }, deleteButton: { disabled: false } }}
        />
        <Chip
          kind="input"
          label="Read only"
          readOnly
          removable
          slotProps={{
            root: { 'data-testid': 'readonly-chip' },
            action: { onClick: () => window.chipSlotEvidence.events.push('readonly-action') },
          }}
        />
        <Chip
          kind="input"
          label="A long recipient name in a narrow right to left chip"
          avatar="AM"
          onDelete={() => {}}
          slotProps={{ root: { 'data-testid': 'rtl-chip', 'dir': 'rtl', 'style': { width: 180 } } }}
        />
      </div>
      <Toolbar.Root aria-label="Custom chip toolbar">
        <ChipSetContext.Provider value={toolbarContext}>
          <Chip kind="assist" label="First toolbar chip" slots={{ action: Action }} />
          <Chip kind="assist" label="Second toolbar chip" slots={{ action: Action }} />
        </ChipSetContext.Provider>
      </Toolbar.Root>
      <h2>Combobox removal composition</h2>
      <ComboboxChip />
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Chip slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
