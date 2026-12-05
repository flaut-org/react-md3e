import { createRoot } from 'react-dom/client';
import type { ComponentPropsWithRef } from 'react';
import { ThemeProvider } from '../../../../theme/theme-provider/theme-provider.component';
import { Surface } from '../../../surface/surface.component';
import { Menu } from '../../menu.component';
import { MenuItem } from '../menu-item.component';
import { menuItemTokens } from '../menu-item.tokens';
import { MenuCheckboxItem } from '../../menu-checkbox-item/menu-checkbox-item.component';
import { MenuRadioGroup } from '../../menu-radio-group/menu-radio-group.component';
import { MenuRadioItem } from '../../menu-radio-item/menu-radio-item.component';

interface MenuItemSlotEvidence {
  events: string[];
  nodes: Record<string, HTMLElement | null>;
  cleanups: string[];
  states: string[];
}

declare global {
  interface Window {
    menuItemSlotEvidence: MenuItemSlotEvidence;
  }
}

window.menuItemSlotEvidence = { events: [], nodes: {}, cleanups: [], states: [] };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.menuItemSlotEvidence.nodes[name] = node;

    return () => {
      window.menuItemSlotEvidence.nodes[name] = null;
      window.menuItemSlotEvidence.cleanups.push(name);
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

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-forwarded-menu-item="" />;
}

function ForwardingSpan(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-forwarded-menu-item-part="" />;
}

function Fixture() {
  return (
    <ThemeProvider slotProps={{ root: { style: { minHeight: '100vh', padding: 16 } } }}>
      <h1>MenuItem slots</h1>
      <Menu
        trigger={<button type="button">Slot item commands</button>}
        keepMounted={false}
        modal={false}
        slotProps={{ paper: { 'aria-label': 'Slot item commands', 'data-testid': 'item-menu' } }}
      >
        <MenuItem
          leading="☆"
          trailing="⌘A"
          supportingText="Apply the first command"
          textValue="Alpha command"
          selected
          disableRipple
          slots={{
            root: ForwardingRoot,
            content: ForwardingSpan,
            leadingIcon: ForwardingSpan,
            label: ForwardingSpan,
            supportingText: ForwardingSpan,
            trailing: ForwardingSpan,
          }}
          onClick={() => {
            window.menuItemSlotEvidence.events.push('own-alpha');
          }}
          slotProps={{
            root: (state) => {
              window.menuItemSlotEvidence.states.push(
                `${state.disabled}:${state.selected}:${state.closeOnClick}:${state.disableRipple}`,
              );

              return {
                'id': 'alpha-command',
                'ref': refs.root,
                'className': 'custom-item',
                'style': { outlineOffset: -5 },
                'role': 'checkbox',
                'tabIndex': 8,
                'aria-checked': false,
                'aria-disabled': true,
                'data-disabled': '',
                'data-selected': false,
                'data-md3-menu-item': 'incorrect',
                'onClick': () => window.menuItemSlotEvidence.events.push('slot-alpha'),
              };
            },
            content: { 'ref': refs.content, 'className': 'custom-content', 'data-md3-menu-item-body': 'incorrect' },
            leadingIcon: { 'ref': refs.leadingIcon, 'data-testid': 'item-leading', 'aria-hidden': false },
            label: {
              'id': 'alpha-label',
              'ref': refs.label,
              'data-testid': 'item-label',
              'className': 'custom-item-label',
            },
            supportingText: {
              'id': 'alpha-description',
              'ref': refs.supportingText,
              'data-testid': 'item-description',
            },
            trailing: { 'ref': refs.trailing, 'data-testid': 'item-trailing' },
          }}
        >
          <strong>Alpha command</strong>
        </MenuItem>
        <MenuItem
          disabled
          href="#disabled"
          onClick={() => {
            window.menuItemSlotEvidence.events.push('disabled-action');
          }}
          slotProps={{ root: { 'aria-disabled': false, 'tabIndex': 7 } }}
        >
          Disabled command
        </MenuItem>
        <MenuItem
          slots={{ root: Surface }}
          closeOnClick={false}
          onClick={() => {
            window.menuItemSlotEvidence.events.push('surface-action');
          }}
          slotProps={{ root: { 'data-testid': 'surface-item' } }}
        >
          Surface command
        </MenuItem>
        <MenuItem onClick={() => false}>Veto command</MenuItem>
        <MenuItem onClick={(event) => event.preventDefault()}>Prevented command</MenuItem>
        <MenuItem href="#blocked" slotProps={{ root: { onClick: (event) => event.preventDefault() } }}>
          Slot prevented command
        </MenuItem>
        <MenuItem href="#destination" target="_self" rel="bookmark">
          Navigate command
        </MenuItem>
        <MenuItem slotProps={{ root: { 'data-testid': 'default-item' } }}>Default command</MenuItem>
      </Menu>
      <Menu
        trigger={<button type="button">Token item commands</button>}
        modal={false}
        variant="vibrant"
        slotProps={{
          trigger: { style: { [menuItemTokens.iconSize]: '3px' } },
          root: {
            style: {
              [menuItemTokens.minHeight]: '62px',
              [menuItemTokens.gap]: '17px',
              [menuItemTokens.paddingBlock]: '11px',
              [menuItemTokens.paddingInline]: '19px',
              [menuItemTokens.containerShape]: '22px',
              [menuItemTokens.containerColor]: 'rgb(20, 40, 60)',
              [menuItemTokens.labelColor]: 'rgb(60, 80, 100)',
              [menuItemTokens.iconColor]: 'rgb(70, 90, 110)',
              [menuItemTokens.supportingTextColor]: 'rgb(80, 100, 120)',
              [menuItemTokens.trailingColor]: 'rgb(90, 110, 130)',
              [menuItemTokens.fontSize]: '17px',
              [menuItemTokens.lineHeight]: '23px',
              [menuItemTokens.supportingTextFontSize]: '13px',
              [menuItemTokens.supportingTextLineHeight]: '18px',
            },
          },
          paper: { 'aria-label': 'Token item commands' },
        }}
      >
        <MenuItem leading="☆" trailing="⌘G" supportingText="General description">
          General command
        </MenuItem>
        <MenuItem selected leading="☆" trailing="⌘S" supportingText="Selected description">
          General selected command
        </MenuItem>
        <MenuItem
          selected
          leading="☆"
          trailing="⌘P"
          supportingText="Specific description"
          slotProps={{
            root: {
              style: {
                [menuItemTokens.selectedContainerColor]: 'rgb(30, 50, 70)',
                [menuItemTokens.selectedLabelColor]: 'rgb(100, 120, 140)',
                [menuItemTokens.selectedContainerShape]: '26px',
              },
            },
          }}
        >
          Specific selected command
        </MenuItem>
        <MenuItem
          selected
          disabled
          leading="☆"
          trailing="⌘D"
          supportingText="Disabled description"
          slotProps={{
            root: {
              style: {
                [menuItemTokens.selectedContainerColor]: 'rgb(30, 50, 70)',
                [menuItemTokens.selectedLabelColor]: 'rgb(100, 120, 140)',
                [menuItemTokens.disabledContainerColor]: 'rgb(40, 60, 80)',
                [menuItemTokens.disabledLabelColor]: 'rgb(110, 130, 150)',
              },
            },
          }}
        >
          Disabled selected command
        </MenuItem>
      </Menu>
      <Menu
        trigger={<button type="button">Selection adapter commands</button>}
        modal={false}
        slotProps={{ paper: { 'aria-label': 'Selection adapter commands' } }}
      >
        <MenuCheckboxItem>Retained setting</MenuCheckboxItem>
        <MenuRadioGroup defaultValue="one" label="Order">
          <MenuRadioItem value="one">First setting</MenuRadioItem>
          <MenuRadioItem value="two">Second setting</MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
      <Menu
        trigger={<button type="button">RTL item commands</button>}
        slotProps={{ paper: { 'dir': 'rtl', 'aria-label': 'RTL item commands', 'data-testid': 'rtl-item-menu' } }}
      >
        <MenuItem leading="☆" trailing="⌘L" supportingText="تفاصيل الأمر">
          أمر طويل يمكن أن يلتف على عدة أسطر دون أن يقطع النص أو الرمز
        </MenuItem>
        <MenuItem>أمر آخر</MenuItem>
      </Menu>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('MenuItem slot fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
