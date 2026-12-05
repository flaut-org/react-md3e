import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '../../../../theme/theme-provider/theme-provider.component';
import { Surface } from '../../../surface/surface.component';
import { Menu } from '../../menu.component';
import { MenuRadioGroup } from '../../menu-radio-group/menu-radio-group.component';
import { MenuRadioItem } from '../menu-radio-item.component';
import { menuRadioItemTokens as tokens } from '../menu-radio-item.tokens';
import type { MenuRadioItemOwnerState, MenuRadioItemSlotProps } from '../../menu.types';

interface RadioEvidence {
  events: string[];
  nodes: Record<string, HTMLElement | null>;
  cleanups: string[];
  states: Record<string, { checked: boolean; disabled: boolean; value: string; leaked: boolean }>;
}

declare global {
  interface Window {
    menuRadioSlotEvidence: RadioEvidence;
  }
}

window.menuRadioSlotEvidence = { events: [], nodes: {}, cleanups: [], states: {} };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.menuRadioSlotEvidence.nodes[name] = node;

    return () => {
      window.menuRadioSlotEvidence.nodes[name] = null;
      window.menuRadioSlotEvidence.cleanups.push(name);
    };
  };
}

const refs = {
  root: recordRef('root'),
  content: recordRef('content'),
  leadingIcon: recordRef('leadingIcon'),
  label: recordRef('label'),
  supportingText: recordRef('supportingText'),
  trailing: recordRef('trailing'),
};

function part(name: keyof typeof refs, state: MenuRadioItemOwnerState) {
  window.menuRadioSlotEvidence.states[name] = {
    checked: state.checked,
    disabled: state.disabled,
    value: state.value,
    leaked: 'slots' in state || 'slotProps' in state,
  };

  return {
    'ref': refs[name],
    'data-part': name,
    'data-owner-checked': String(state.checked),
    'data-owner-disabled': String(state.disabled),
  };
}

const customSlotProps: MenuRadioItemSlotProps = {
  root: (state) => ({
    ...part('root', state),
    'id': state.checked ? 'selected-metric' : 'unselected-metric',
    'dir': 'ltr',
    'className': 'custom-radio-root',
    'style': { outlineOffset: -5 },
    'role': 'radio',
    'tabIndex': 8,
    'aria-checked': !state.checked,
    'aria-disabled': !state.disabled,
    'data-checked': 'incorrect',
    'data-disabled': 'incorrect',
    'data-md3-menu-item': 'incorrect',
    'onClick': () => window.menuRadioSlotEvidence.events.push('slot-click'),
  }),
  content: (state) => ({
    ...part('content', state),
    'className': 'custom-radio-content',
    'data-md3-menu-item-body': 'incorrect',
  }),
  leadingIcon: (state) => ({ ...part('leadingIcon', state), 'aria-hidden': false }),
  label: (state) => ({ ...part('label', state), id: 'metric-label', className: 'custom-radio-label' }),
  supportingText: (state) => ({ ...part('supportingText', state), id: 'metric-description' }),
  trailing: (state) => part('trailing', state),
};

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-forwarded-radio="" />;
}

function ForwardingSpan(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-forwarded-radio-part="" />;
}

function Fixture() {
  const [locked, setLocked] = useState(false);
  const [acceptedValue, setAcceptedValue] = useState('initial');

  return (
    <ThemeProvider slotProps={{ root: { style: { minHeight: '100vh', padding: 16 } } }}>
      <h1>MenuRadioItem slots</h1>
      <Menu
        trigger={<button type="button">Radio settings</button>}
        modal={false}
        keepMounted={false}
        slotProps={{ paper: { 'aria-label': 'Radio settings', 'data-testid': 'radio-menu' } }}
      >
        <MenuRadioGroup
          label="Units"
          defaultValue="metric"
          onChange={(event, value) => {
            window.menuRadioSlotEvidence.events.push(`group:${value}:${event instanceof Event}`);
          }}
        >
          <MenuRadioItem
            value="metric"
            closeOnClick={false}
            disableRipple
            leading="☆"
            trailing="⌘M"
            supportingText="Kilometres and kilograms"
            textValue="Metric"
            slots={{
              root: ForwardingRoot,
              content: ForwardingSpan,
              leadingIcon: ForwardingSpan,
              label: ForwardingSpan,
              supportingText: ForwardingSpan,
              trailing: ForwardingSpan,
            }}
            slotProps={customSlotProps}
            onClick={() => {
              window.menuRadioSlotEvidence.events.push('own-click');
            }}
          >
            <strong>Metric</strong>
          </MenuRadioItem>
          <MenuRadioItem
            value="imperial"
            closeOnClick={false}
            slots={{ root: Surface }}
            slotProps={{
              root: (state) => ({
                'id': 'imperial-setting',
                'data-testid': 'surface-radio',
                'data-owner-checked': String(state.checked),
              }),
            }}
          >
            Imperial
          </MenuRadioItem>
          <MenuRadioItem value="disabled" disabled closeOnClick={false}>
            Disabled units
          </MenuRadioItem>
          <MenuRadioItem value="veto" closeOnClick={false} onClick={() => false}>
            Veto click
          </MenuRadioItem>
          <MenuRadioItem value="prevent" closeOnClick={false} onClick={(event) => event.preventDefault()}>
            Prevent click
          </MenuRadioItem>
          <MenuRadioItem
            value="slot-prevent"
            closeOnClick={false}
            slotProps={{ root: { onClick: (event) => event.preventDefault() } }}
          >
            Prevent slot click
          </MenuRadioItem>
          <MenuRadioItem value="closing">Closing choice</MenuRadioItem>
        </MenuRadioGroup>
        <MenuRadioGroup
          label="Controlled"
          value="fixed"
          onChange={(_, value) => {
            window.menuRadioSlotEvidence.events.push(`controlled:${value}`);
          }}
        >
          <MenuRadioItem value="fixed" closeOnClick={false}>
            Fixed choice
          </MenuRadioItem>
          <MenuRadioItem
            value="other"
            closeOnClick={false}
            slotProps={{ root: (state) => ({ 'data-owner-checked': String(state.checked) }) }}
          >
            Controlled other
          </MenuRadioItem>
        </MenuRadioGroup>
        <MenuRadioGroup label="Veto group" defaultValue="old" onChange={() => false}>
          <MenuRadioItem value="new" closeOnClick={false}>
            Veto group change
          </MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
      <Menu
        trigger={<button type="button">Token radio settings</button>}
        modal={false}
        variant="vibrant"
        slotProps={{
          trigger: { style: { [tokens.iconSize]: '3px' } },
          root: {
            style: {
              [tokens.minHeight]: '62px',
              [tokens.gap]: '17px',
              [tokens.paddingBlock]: '11px',
              [tokens.paddingInline]: '19px',
              [tokens.containerShape]: '22px',
              [tokens.containerColor]: 'rgb(20, 40, 60)',
              [tokens.labelColor]: 'rgb(60, 80, 100)',
              [tokens.iconColor]: 'rgb(70, 90, 110)',
              [tokens.supportingTextColor]: 'rgb(80, 100, 120)',
              [tokens.trailingColor]: 'rgb(90, 110, 130)',
              [tokens.fontSize]: '17px',
              [tokens.lineHeight]: '23px',
              [tokens.supportingTextFontSize]: '13px',
              [tokens.supportingTextLineHeight]: '18px',
            },
          },
          paper: { 'aria-label': 'Token radio settings' },
        }}
      >
        <MenuRadioGroup defaultValue="checked">
          <MenuRadioItem
            value="general"
            closeOnClick={false}
            leading="☆"
            trailing="⌘G"
            supportingText="General description"
          >
            General choice
          </MenuRadioItem>
          <MenuRadioItem
            value="checked"
            closeOnClick={false}
            leading="☆"
            trailing="⌘C"
            supportingText="Checked description"
          >
            General checked choice
          </MenuRadioItem>
        </MenuRadioGroup>
        <MenuRadioGroup value={acceptedValue} onChange={(_, value) => setAcceptedValue(value)}>
          <MenuRadioItem
            value="specific"
            closeOnClick={false}
            leading="☆"
            trailing="⌘P"
            supportingText="Specific description"
            slotProps={{
              root: {
                style: {
                  [tokens.checkedContainerColor]: 'rgb(30, 50, 70)',
                  [tokens.checkedLabelColor]: 'rgb(100, 120, 140)',
                  [tokens.checkedContainerShape]: '26px',
                },
              },
            }}
          >
            Controlled accepted choice
          </MenuRadioItem>
          <MenuRadioItem value="initial" closeOnClick={false}>
            Controlled initial choice
          </MenuRadioItem>
        </MenuRadioGroup>
        <MenuRadioGroup defaultValue="disabled" disabled>
          <MenuRadioItem
            value="disabled"
            closeOnClick={false}
            leading="☆"
            trailing="⌘D"
            supportingText="Disabled description"
            slotProps={{
              root: {
                className: 'custom-disabled-radio',
                style: {
                  [tokens.checkedContainerColor]: 'rgb(30, 50, 70)',
                  [tokens.checkedLabelColor]: 'rgb(100, 120, 140)',
                  [tokens.disabledContainerColor]: 'rgb(40, 60, 80)',
                  [tokens.disabledLabelColor]: 'rgb(110, 130, 150)',
                },
              },
            }}
          >
            Disabled checked choice
          </MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
      <Menu
        trigger={<button type="button">Lockable radio</button>}
        modal={false}
        disabled={locked}
        slotProps={{ paper: { 'aria-label': 'Lockable radio' } }}
      >
        <MenuRadioGroup label="Lock" defaultValue="open" onChange={() => setLocked(true)}>
          <MenuRadioItem
            value="lock"
            closeOnClick={false}
            slotProps={{
              root: (state) => ({
                'data-owner-disabled': String(state.disabled),
                'data-owner-checked': String(state.checked),
              }),
            }}
          >
            Lock menu
          </MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
      <Menu
        trigger={<button type="button">RTL radio settings</button>}
        modal={false}
        slotProps={{ paper: { 'dir': 'rtl', 'aria-label': 'RTL radio settings', 'data-testid': 'rtl-radio-menu' } }}
      >
        <MenuRadioGroup label="الوحدات" defaultValue="metric">
          <MenuRadioItem
            value="metric"
            closeOnClick={false}
            leading="☆"
            trailing="⌘M"
            supportingText="المسافة بالكيلومترات"
            slotProps={{ label: { id: '' }, supportingText: { id: '' } }}
          >
            النظام المتري للمسافات والأوزان
          </MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('MenuRadioItem slot fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
