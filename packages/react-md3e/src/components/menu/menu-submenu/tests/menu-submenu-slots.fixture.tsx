import { createElement, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu } from '../../menu.component';
import { MenuItem } from '../../menu-item/menu-item.component';
import { MenuSubmenu } from '../menu-submenu.component';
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

function Fixture() {
  const [veto, setVeto] = useState(false);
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
          onOpenChange={(next) => !(next && veto)}
        >
          <MenuItem>PDF document</MenuItem>
          <MenuItem>Text document</MenuItem>
        </MenuSubmenu>
        <MenuItem>Other command</MenuItem>
      </Menu>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<Fixture />);
