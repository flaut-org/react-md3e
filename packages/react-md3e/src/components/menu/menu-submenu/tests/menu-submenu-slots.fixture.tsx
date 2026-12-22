import { createElement, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu } from '../../menu.component';
import { MenuItem } from '../../menu-item/menu-item.component';
import { MenuSubmenu } from '../menu-submenu.component';
import { menuSubmenuTokens as tokens } from '../menu-submenu.tokens';
import { menuTokens } from '../../menu.tokens';
import type { MenuSubmenuSlotProps } from '../../menu.types';
import type { SlotProps } from '../../../../internal/slots/slots.types';
import { registerSlotComponent } from '../../../../internal/slots/render-slot-element';

function OwnRoot({
  children,
  slotProps,
}: {
  readonly children?: ReactNode;
  readonly slotProps: { readonly root: SlotProps<'div'> };
}) {
  return createElement('div', { ...slotProps.root, 'data-custom-root': '' }, children);
}

registerSlotComponent(OwnRoot);

function OwnTrigger({
  children,
  slotProps,
}: {
  readonly children?: ReactNode;
  readonly slotProps: { readonly root: SlotProps<'section'> };
}) {
  return createElement('section', slotProps.root, children);
}

registerSlotComponent(OwnTrigger);

function DisabledNativeRoots() {
  return (
    <Menu trigger={<button type="button">Disabled parent</button>} disabled open modal={false}>
      <MenuSubmenu
        label="Default export"
        leading="☆"
        slotProps={{ trigger: { id: 'native-submenu-default', className: 'consumer-trigger' } }}
      >
        <MenuItem>Default child</MenuItem>
      </MenuSubmenu>
      <MenuSubmenu
        label="Registered export"
        leading="☆"
        slots={{ trigger: OwnTrigger }}
        slotProps={{ trigger: { id: 'native-submenu-registered', className: 'consumer-trigger' } }}
      >
        <MenuItem>Registered child</MenuItem>
      </MenuSubmenu>
    </Menu>
  );
}

function Fixture() {
  const [veto, setVeto] = useState(false);
  const openEvents = useRef<Event[]>([]);
  const log = useRef<HTMLOutputElement>(null);
  const slotProps: MenuSubmenuSlotProps = {
    root: (state) => ({ 'data-testid': 'submenu-root', 'data-open': state.open }),
    positioner: (state) => ({ 'data-testid': 'submenu-positioner', 'data-open': state.open }),
    backdrop: { 'data-testid': 'submenu-backdrop' },
    paper: (state) => ({ 'id': 'paper-id', 'className': 'paper-class', 'data-paper': state.open }),
    list: (state) => ({
      'id': 'list-id',
      'className': 'list-class',
      'data-testid': 'submenu-popup',
      'data-list': state.open,
    }),
    trigger: (state) => ({
      'id': 'export-trigger',
      'className': 'consumer-trigger',
      'data-current-open': state.open,
      'data-variant': state.variant,
      'data-density': state.density,
      'role': 'button',
      'tabIndex': 7,
      'aria-controls': 'wrong-menu',
      'aria-expanded': true,
      'data-popup-open': 'incorrect',
    }),
    content: { 'data-testid': 'submenu-content' },
    leadingIcon: { 'data-testid': 'submenu-leading' },
    label: { 'id': 'export-label', 'data-testid': 'submenu-label' },
    trailing: { 'data-testid': 'submenu-trailing' },
    arrow: (state) => ({
      'data-testid': 'submenu-arrow',
      'data-open': state.open,
      'aria-hidden': false,
      'focusable': true,
      'tabIndex': 0,
    }),
  };

  return (
    <main>
      <output hidden ref={log} />
      <label>
        <input type="checkbox" checked={veto} onChange={(event) => setVeto(event.target.checked)} />
        Veto submenu opening
      </label>
      <Menu trigger={<button type="button">Submenu commands</button>} modal={false} variant="vibrant" density={-1}>
        <MenuSubmenu
          label="Export"
          leading="☆"
          slots={{
            root: OwnRoot,
            positioner: OwnRoot,
            paper: OwnRoot,
            list: OwnRoot,
            trigger: OwnRoot,
            content: 'strong',
            leadingIcon: 'i',
            label: 'b',
            trailing: 'em',
            arrow: 'svg',
          }}
          slotProps={slotProps}
          onOpenChange={(next, event) => {
            if (next && document.body.dataset.submenuCase === 'cancel-hover') {
              const before = event.defaultPrevented;

              event.preventDefault();
              openEvents.current.push(event);

              const id = openEvents.current.indexOf(event);

              log.current!.value += `${event.type} #${id} trusted=${event.isTrusted} prevented=${before}->${event.defaultPrevented}\n`;
            }

            return !(next && veto);
          }}
        >
          <MenuItem>PDF document</MenuItem>
          <MenuItem>Text document</MenuItem>
        </MenuSubmenu>
        <MenuItem>Other command</MenuItem>
        <MenuSubmenu label="Unavailable export" disabled leading="◇">
          <MenuItem>Unavailable child</MenuItem>
        </MenuSubmenu>
      </Menu>
      <Menu
        trigger={<button type="button">Token submenu commands</button>}
        modal={false}
        slotProps={{
          trigger: { style: { [tokens.iconSize]: '3px' } },
          root: {
            style: {
              [menuTokens.containerColor]: 'rgb(200, 210, 220)',
              [tokens.minHeight]: '62px',
              [tokens.gap]: '17px',
              [tokens.paddingBlock]: '11px',
              [tokens.paddingInline]: '19px',
              [tokens.containerShape]: '22px',
              [tokens.containerColor]: 'rgb(20, 40, 60)',
              [tokens.labelColor]: 'rgb(60, 80, 100)',
              [tokens.iconColor]: 'rgb(70, 90, 110)',
              [tokens.trailingColor]: 'rgb(90, 110, 130)',
              [tokens.fontSize]: '17px',
              [tokens.lineHeight]: '23px',
            },
          },
        }}
      >
        <MenuSubmenu
          label="General export"
          leading="☆"
          slotProps={{
            trigger: { style: { [menuTokens.containerColor]: 'rgb(1, 2, 3)' } },
            paper: { 'data-testid': 'token-submenu-popup' },
          }}
        >
          <MenuItem>Token child</MenuItem>
        </MenuSubmenu>
        <MenuSubmenu
          label="Specific arrow export"
          leading="☆"
          slotProps={{
            trigger: { style: { [tokens.iconSize]: '26px', [tokens.arrowSize]: '30px' } },
          }}
        >
          <MenuItem>Specific arrow child</MenuItem>
        </MenuSubmenu>
        <MenuSubmenu
          label="Disabled export"
          disabled
          leading="◇"
          slotProps={{
            trigger: {
              className: 'consumer-disabled-trigger',
              style: {
                [tokens.disabledContainerColor]: 'rgb(40, 60, 80)',
                [tokens.disabledLabelColor]: 'rgb(110, 130, 150)',
                [tokens.disabledIconColor]: 'rgb(120, 140, 160)',
                [tokens.disabledTrailingColor]: 'rgb(130, 150, 170)',
              },
            },
          }}
        >
          <MenuItem>Disabled child</MenuItem>
        </MenuSubmenu>
      </Menu>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  document.body.dataset.submenuCase === 'native-disabled' ? <DisabledNativeRoots /> : <Fixture />,
);
