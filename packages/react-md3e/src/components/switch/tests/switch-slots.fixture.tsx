import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { Switch } from '../switch.component';

interface SwitchSlotEvidence {
  readonly events: string[];
  readonly nodes: Record<string, HTMLElement | null>;
  readonly cleanups: Record<string, number>;
  veto: boolean;
}

declare global {
  interface Window {
    switchSlotEvidence: SwitchSlotEvidence;
  }
}

window.switchSlotEvidence = { events: [], nodes: {}, cleanups: {}, veto: false };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.switchSlotEvidence.nodes[name] = node;

    return () => {
      window.switchSlotEvidence.nodes[name] = null;
      window.switchSlotEvidence.cleanups[name] = (window.switchSlotEvidence.cleanups[name] ?? 0) + 1;
    };
  };
}

const rootRef = recordRef('root');
const baseRef = recordRef('switchBase');
const trackRef = recordRef('track');
const thumbRef = recordRef('thumb');
const inputRef = recordRef('inputOwn');
const slotInputRef = recordRef('inputSlot');

function RootPart(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-replacement-root="" />;
}

function BasePart(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-replacement-base="" />;
}

function TrackPart(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-replacement-track="" />;
}

function ThumbPart(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-replacement-thumb="" />;
}

function CustomSwitch() {
  const [checked, setChecked] = useState(false);

  return (
    <Switch
      checked={checked}
      disabled={false}
      readOnly={false}
      required={false}
      name="own-name"
      value="own-value"
      form="own-form"
      inputRef={inputRef}
      checkedIcon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 12 4 4 8-8" />
        </svg>
      }
      onChange={(event, next) => {
        window.switchSlotEvidence.events.push(
          `change:${next}:${event.target === window.switchSlotEvidence.nodes.inputOwn}`,
        );

        if (window.switchSlotEvidence.veto) {
          event.preventDefault();
        } else {
          setChecked(next);
        }
      }}
      slots={{ root: RootPart, switchBase: BasePart, track: TrackPart, thumb: ThumbPart }}
      slotProps={{
        root: (state) => ({
          'id': 'slotted-root',
          'ref': rootRef,
          'aria-label': 'Slotted setting',
          'role': 'checkbox',
          'aria-checked': true,
          'aria-disabled': true,
          'aria-readonly': true,
          'aria-required': true,
          'data-md3-switch': 'incorrect',
          'data-checked': 'incorrect',
          'data-disabled': 'incorrect',
          'data-owner-state': `${state.checked}:${state.disabled}:${state.readOnly}:${state.required}:${state.disableRipple}:${state.hasIcon}`,
          'className': 'custom-root',
          'style': { outlineOffset: 7 },
          'onClick': () => window.switchSlotEvidence.events.push(`root-click:${state.checked}`),
          'onKeyDown': (event) => window.switchSlotEvidence.events.push(`root-key:${event.key}`),
        }),
        switchBase: (state) => ({
          'ref': baseRef,
          'title': 'Moving state layer',
          'className': 'custom-base',
          'aria-hidden': false,
          'data-md3-switch-position': 'incorrect',
          'data-owner-checked': state.checked,
        }),
        track: (state) => ({
          'ref': trackRef,
          'title': 'Track',
          'className': 'custom-track',
          'aria-hidden': false,
          'data-md3-switch-track': 'incorrect',
          'data-owner-checked': state.checked,
        }),
        thumb: (state) => ({
          'ref': thumbRef,
          'title': 'Handle',
          'className': 'custom-thumb',
          'data-md3-switch-handle': 'incorrect',
          'data-checked': 'incorrect',
          'data-has-icon': false,
          'data-owner-checked': state.checked,
        }),
        input: {
          id: 'slotted-input',
          ref: slotInputRef,
          name: 'ignored-name',
          value: 'ignored-value',
          form: 'ignored-form',
          required: true,
          disabled: true,
          readOnly: true,
        },
      }}
    />
  );
}

function Fixture() {
  const [mounted, setMounted] = useState(true);

  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { style: { minHeight: '100vh', padding: 24 } } }}>
      <h1>Switch slots</h1>
      <form id="own-form" />
      <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
        <label htmlFor="slotted-input">Explicit native label</label>
        {mounted && <CustomSwitch />}
        <span id="explicit-switch-name">Labelled by wins</span>
        <label htmlFor="default-switch-input">Second native label</label>
        <Switch
          slotProps={{
            root: {
              'aria-label': 'Ignored root label',
              'aria-labelledby': 'explicit-switch-name',
              'data-testid': 'default-switch',
            },
            input: { id: 'default-switch-input' },
          }}
        />
        <Switch
          slotProps={{
            root: { 'aria-label': 'Native route', 'data-testid': 'native-route' },
            input: { id: 'native-route-input', name: 'native-route', value: 'yes', form: 'own-form', required: true },
          }}
        />
        <Switch
          defaultChecked
          slotProps={{
            root: { 'aria-label': 'Disabled native route', 'tabIndex': 0 },
            input: { id: 'disabled-input', name: 'disabled', form: 'own-form', disabled: true },
          }}
        />
        <Switch
          defaultChecked
          slotProps={{
            root: { 'aria-label': 'Read-only native route' },
            input: { id: 'readonly-input', name: 'readonly', value: 'locked', form: 'own-form', readOnly: true },
          }}
        />
        <Switch
          checked={false}
          onChange={(_event, next) => window.switchSlotEvidence.events.push(`fixed-change:${next}`)}
          slotProps={{ root: { 'aria-label': 'Fixed controlled setting' }, input: { id: 'fixed-input' } }}
        />
        <Switch slotProps={{ root: { 'aria-label': 'RTL setting', 'dir': 'rtl', 'data-testid': 'rtl-switch' } }} />
        <button type="button" onClick={() => setMounted((current) => !current)}>
          Toggle custom switch
        </button>
      </div>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Switch slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
