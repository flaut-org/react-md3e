import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '../../../../theme/theme-provider/theme-provider.component';
import { Surface } from '../../../surface/surface.component';
import { Menu } from '../../menu.component';
import { MenuCheckboxItem } from '../menu-checkbox-item.component';
import { menuCheckboxItemTokens as tokens } from '../menu-checkbox-item.tokens';
import type { MenuCheckboxItemOwnerState, MenuCheckboxItemSlotProps } from '../../menu.types';

interface CheckboxEvidence {
  events: string[];
  nodes: Record<string, HTMLElement | null>;
  cleanups: string[];
  states: Record<string, { checked: boolean; disabled: boolean; closeOnClick: boolean; leaked: boolean }>;
}

declare global {
  interface Window {
    menuCheckboxSlotEvidence: CheckboxEvidence;
  }
}

window.menuCheckboxSlotEvidence = { events: [], nodes: {}, cleanups: [], states: {} };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.menuCheckboxSlotEvidence.nodes[name] = node;

    return () => {
      window.menuCheckboxSlotEvidence.nodes[name] = null;
      window.menuCheckboxSlotEvidence.cleanups.push(name);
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

function part(name: keyof typeof refs, state: MenuCheckboxItemOwnerState) {
  window.menuCheckboxSlotEvidence.states[name] = {
    checked: state.checked,
    disabled: state.disabled,
    closeOnClick: state.closeOnClick,
    leaked: 'slots' in state || 'slotProps' in state,
  };

  return {
    'ref': refs[name],
    'data-part': name,
    'data-owner-checked': String(state.checked),
    'data-owner-disabled': String(state.disabled),
  };
}

const customSlotProps: MenuCheckboxItemSlotProps = {
  root: (state) => ({
    ...part('root', state),
    'id': 'custom-setting',
    'dir': 'ltr',
    'className': 'custom-checkbox-root',
    'style': { outlineOffset: -5 },
    'role': 'checkbox',
    'tabIndex': 8,
    'aria-checked': !state.checked,
    'aria-disabled': !state.disabled,
    'data-checked': 'incorrect',
    'data-disabled': 'incorrect',
    'data-md3-menu-item': 'incorrect',
    'onClick': () => window.menuCheckboxSlotEvidence.events.push('slot-click'),
  }),
  content: (state) => ({
    ...part('content', state),
    'className': 'custom-checkbox-content',
    'data-md3-menu-item-body': 'incorrect',
  }),
  leadingIcon: (state) => ({ ...part('leadingIcon', state), 'aria-hidden': false }),
  label: (state) => ({ ...part('label', state), id: 'custom-setting-label', className: 'custom-checkbox-label' }),
  supportingText: (state) => ({ ...part('supportingText', state), id: 'custom-setting-description' }),
  trailing: (state) => part('trailing', state),
};

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-forwarded-checkbox="" />;
}

function ForwardingSpan(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-forwarded-checkbox-part="" />;
}

function Fixture() {
  const [parentDisabled, setParentDisabled] = useState(false);
  const [acceptedChecked, setAcceptedChecked] = useState(false);

  return (
    <ThemeProvider slotProps={{ root: { style: { minHeight: '100vh', padding: 16 } } }}>
      <h1>MenuCheckboxItem slots</h1>
      <Menu
        trigger={<button type="button">Checkbox settings</button>}
        modal={false}
        keepMounted={false}
        slotProps={{ paper: { 'aria-label': 'Checkbox settings', 'data-testid': 'checkbox-menu' } }}
      >
        <MenuCheckboxItem
          defaultChecked
          disableRipple
          leading="☆"
          trailing="⌘D"
          supportingText="Show detailed information"
          textValue="Details"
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
            window.menuCheckboxSlotEvidence.events.push('own-click');
          }}
          onChange={(event, checked) => {
            window.menuCheckboxSlotEvidence.events.push(`change:${checked}:${event instanceof Event}`);
          }}
        >
          <strong>Details</strong>
        </MenuCheckboxItem>
        <MenuCheckboxItem
          checked={false}
          leading="☆"
          onChange={(_, checked) => {
            window.menuCheckboxSlotEvidence.events.push(`controlled:${checked}`);
          }}
          slotProps={{ root: (state) => ({ 'data-owner-checked': String(state.checked) }) }}
        >
          Controlled setting
        </MenuCheckboxItem>
        <MenuCheckboxItem
          disabled
          onChange={() => {
            window.menuCheckboxSlotEvidence.events.push('disabled-change');
          }}
        >
          Disabled setting
        </MenuCheckboxItem>
        <MenuCheckboxItem onClick={() => false}>Veto click</MenuCheckboxItem>
        <MenuCheckboxItem onClick={(event) => event.preventDefault()}>Prevent click</MenuCheckboxItem>
        <MenuCheckboxItem
          slotProps={{ root: { onClick: (event) => event.preventDefault() } }}
          onClick={() => {
            window.menuCheckboxSlotEvidence.events.push('prevented-own-click');
          }}
        >
          Prevent slot click
        </MenuCheckboxItem>
        <MenuCheckboxItem onChange={() => false}>Veto change</MenuCheckboxItem>
        <MenuCheckboxItem onChange={(event) => event.preventDefault()}>Prevent change</MenuCheckboxItem>
        <MenuCheckboxItem
          slots={{ root: Surface }}
          slotProps={{
            root: (state) => ({ 'data-testid': 'surface-checkbox', 'data-owner-checked': String(state.checked) }),
          }}
        >
          Surface setting
        </MenuCheckboxItem>
        <MenuCheckboxItem closeOnClick>Closing setting</MenuCheckboxItem>
      </Menu>
      <Menu
        trigger={<button type="button">Token checkbox settings</button>}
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
          paper: { 'aria-label': 'Token checkbox settings' },
        }}
      >
        <MenuCheckboxItem leading="☆" trailing="⌘G" supportingText="General description">
          General setting
        </MenuCheckboxItem>
        <MenuCheckboxItem defaultChecked leading="☆" trailing="⌘C" supportingText="Checked description">
          General checked setting
        </MenuCheckboxItem>
        <MenuCheckboxItem
          checked={acceptedChecked}
          onChange={(_, checked) => setAcceptedChecked(checked)}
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
          Controlled accepted setting
        </MenuCheckboxItem>
        <MenuCheckboxItem
          defaultChecked
          disabled
          leading="☆"
          trailing="⌘D"
          supportingText="Disabled description"
          slotProps={{
            root: {
              className: 'custom-disabled-checkbox',
              style: {
                [tokens.checkedContainerColor]: 'rgb(30, 50, 70)',
                [tokens.checkedLabelColor]: 'rgb(100, 120, 140)',
                [tokens.disabledContainerColor]: 'rgb(40, 60, 80)',
                [tokens.disabledLabelColor]: 'rgb(110, 130, 150)',
              },
            },
          }}
        >
          Disabled checked setting
        </MenuCheckboxItem>
      </Menu>
      <Menu
        trigger={<button type="button">Lockable settings</button>}
        disabled={parentDisabled}
        modal={false}
        slotProps={{ paper: { 'aria-label': 'Lockable settings' } }}
      >
        <MenuCheckboxItem
          onChange={() => setParentDisabled(true)}
          slotProps={{
            root: (state) => ({
              'data-owner-checked': String(state.checked),
              'data-owner-disabled': String(state.disabled),
            }),
          }}
        >
          Lock menu
        </MenuCheckboxItem>
      </Menu>
      <Menu
        trigger={<button type="button">RTL checkbox settings</button>}
        modal={false}
        slotProps={{
          paper: { 'dir': 'rtl', 'aria-label': 'RTL checkbox settings', 'data-testid': 'rtl-checkbox-menu' },
        }}
      >
        <MenuCheckboxItem
          leading="☆"
          trailing="⌘D"
          supportingText="تفاصيل الإعداد"
          slotProps={{ label: { id: '' }, supportingText: { id: '' } }}
        >
          إعداد طويل يمكن أن يلتف على عدة أسطر دون أن يقطع النص أو الرمز
        </MenuCheckboxItem>
      </Menu>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('MenuCheckboxItem slot fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
