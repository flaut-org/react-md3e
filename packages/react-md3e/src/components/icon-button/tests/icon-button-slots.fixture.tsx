import { Toggle } from '@base-ui/react/toggle';
import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { renderSlotElement } from '../../../internal/slots/render-slot-element';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { IconButton } from '../icon-button.component';

interface IconButtonSlotEvidence {
  clicks: number;
  fixedClicks: number;
  disabledClicks: number;
  submissions: number;
  readonly nodes: Record<string, HTMLButtonElement | null>;
  readonly cleanups: Record<string, number>;
}

declare global {
  interface Window {
    iconButtonSlotEvidence: IconButtonSlotEvidence;
  }
}

window.iconButtonSlotEvidence = {
  clicks: 0,
  fixedClicks: 0,
  disabledClicks: 0,
  submissions: 0,
  nodes: {},
  cleanups: {},
};

function recordRef(name: string) {
  return (node: HTMLButtonElement | null) => {
    window.iconButtonSlotEvidence.nodes[name] = node;

    return () => {
      window.iconButtonSlotEvidence.nodes[name] = null;
      window.iconButtonSlotEvidence.cleanups[name] = (window.iconButtonSlotEvidence.cleanups[name] ?? 0) + 1;
    };
  };
}

const customRef = recordRef('custom');
const primitiveRef = recordRef('primitive');
const primitiveSlotRef = recordRef('primitiveSlot');

function CustomRoot(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} data-custom-root="" />;
}

function Icon() {
  return (
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" />
    </svg>
  );
}

function Fixture() {
  const [selected, setSelected] = useState(false);
  const [mounted, setMounted] = useState(true);

  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { style: { minHeight: '100vh', padding: 24 } } }}>
      <main>
        <h1>IconButton slots</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            window.iconButtonSlotEvidence.submissions += 1;
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            {mounted && (
              <IconButton
                variant="tonal"
                selected={selected}
                slots={{ root: CustomRoot }}
                slotProps={{
                  root: (state) => ({
                    'aria-label': 'Custom favorite',
                    'id': 'custom-favorite',
                    'className': 'custom-action',
                    'style': { outlineOffset: 7 },
                    'dir': 'rtl',
                    'ref': customRef,
                    'role': 'checkbox',
                    'disabled': true,
                    'aria-disabled': true,
                    'aria-pressed': !state.selected,
                    'data-size': 'wrong',
                    'data-owner-state': `${state.variant}:${state.size}:${state.shape}:${state.width}:${state.selected}:${state.disabled}:${state.disableRipple}`,
                    'onClick': () => {
                      window.iconButtonSlotEvidence.clicks += 1;
                      setSelected((current) => !current);
                    },
                  }),
                }}
              >
                <Icon />
              </IconButton>
            )}
            <IconButton variant="tonal" selected={false} slotProps={{ root: { 'aria-label': 'Default favorite' } }}>
              <Icon />
            </IconButton>
            <IconButton
              selected={false}
              slotProps={{
                root: {
                  'aria-label': 'Fixed favorite',
                  'onClick': () => {
                    window.iconButtonSlotEvidence.fixedClicks += 1;
                  },
                },
              }}
            >
              <Icon />
            </IconButton>
            <IconButton
              disabled
              slots={{ root: CustomRoot }}
              slotProps={{
                root: {
                  'aria-label': 'Disabled favorite',
                  'disabled': false,
                  'aria-disabled': false,
                  'onClick': () => {
                    window.iconButtonSlotEvidence.disabledClicks += 1;
                  },
                },
              }}
            >
              <Icon />
            </IconButton>
            <IconButton disableRipple slotProps={{ root: { 'aria-label': 'Quiet favorite' } }}>
              <Icon />
            </IconButton>
            <IconButton slotProps={{ root: { 'aria-label': 'Submit favorite', 'type': 'submit' } }}>
              <Icon />
            </IconButton>
            <span id="labelled-favorite">Labelled favorite</span>
            <IconButton slotProps={{ root: () => ({ 'aria-labelledby': 'labelled-favorite' }) }}>
              <Icon />
            </IconButton>
            {mounted && (
              <Toggle
                ref={primitiveRef}
                render={(props) =>
                  renderSlotElement(
                    <IconButton
                      size="extraSmall"
                      variant="standard"
                      slotProps={{
                        root: (state) => ({
                          'aria-label': 'Primitive favorite',
                          'ref': primitiveSlotRef,
                          'data-owner-selected': state.selected,
                        }),
                      }}
                    >
                      <Icon />
                    </IconButton>,
                    props,
                  )
                }
              />
            )}
          </div>
        </form>
        <button type="button" onClick={() => setMounted((current) => !current)}>
          Toggle mounted actions
        </button>
      </main>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('IconButton slot fixture requires a root.');
}

createRoot(host).render(<Fixture />);
