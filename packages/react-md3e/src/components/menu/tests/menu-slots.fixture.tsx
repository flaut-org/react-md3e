import { createRoot } from 'react-dom/client';
import type { ComponentPropsWithRef } from 'react';
import { Button } from '../../button/button.component';
import { Surface } from '../../surface/surface.component';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { Menu } from '../menu.component';
import { MenuGroup } from '../menu-group/menu-group.component';
import { MenuItem } from '../menu-item/menu-item.component';
import { menuTokens } from '../menu.tokens';

interface MenuSlotEvidence {
  readonly events: string[];
  readonly nodes: Record<string, HTMLElement | null>;
  readonly states: string[];
  vetoClose: boolean;
}

declare global {
  interface Window {
    menuSlotEvidence: MenuSlotEvidence;
  }
}

window.menuSlotEvidence = { events: [], nodes: {}, states: [], vetoClose: false };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.menuSlotEvidence.nodes[name] = node;

    return () => {
      window.menuSlotEvidence.nodes[name] = null;
    };
  };
}

const originalTriggerRef = recordRef('originalTrigger');
const triggerRef = recordRef('trigger');
const rootRef = recordRef('root');
const positionerRef = recordRef('positioner');
const paperRef = recordRef('paper');
const listRef = recordRef('list');

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-forwarded-menu-part="" />;
}

function SlotMenu() {
  return (
    <Menu
      trigger={
        <Button
          slotProps={{
            root: {
              'ref': originalTriggerRef,
              'data-original-trigger': '',
              'onClick': () => window.menuSlotEvidence.events.push('original-trigger'),
            },
          }}
        >
          Custom slot commands
        </Button>
      }
      modal={false}
      keepMounted={false}
      layout="grouped"
      variant="vibrant"
      density={-1}
      onClose={(_event, reason) => {
        window.menuSlotEvidence.events.push(`close:${reason}`);

        return !window.menuSlotEvidence.vetoClose;
      }}
      slots={{
        root: ForwardingPart,
        backdrop: ForwardingPart,
        positioner: ForwardingPart,
        paper: ForwardingPart,
        list: ForwardingPart,
      }}
      slotProps={{
        trigger: {
          'ref': triggerRef,
          'data-testid': 'menu-slot-trigger',
          'onClick': () => window.menuSlotEvidence.events.push('slot-trigger'),
        },
        root: { 'ref': rootRef, 'data-testid': 'menu-slot-root', 'className': 'slot-root-class' },
        backdrop: { 'data-testid': 'menu-slot-backdrop', 'aria-hidden': false, 'role': 'dialog' },
        positioner: {
          'ref': positionerRef,
          'data-testid': 'menu-slot-positioner',
          'data-md3-menu-layout': 'incorrect',
          'className': 'slot-positioner-class',
        },
        paper: (state) => {
          window.menuSlotEvidence.states.push(
            `${state.open}:${state.variant}:${state.density}:${state.layout}:${state.keepMounted}:${state.offset}`,
          );

          return {
            'ref': paperRef,
            'title': 'paper title',
            'className': 'slot-paper-class',
            'style': { outlineOffset: 2, borderColor: 'rgb(1, 2, 3)' },
            'data-owner-open': state.open,
            'role': 'dialog',
            'tabIndex': 0,
            'data-md3-menu': 'incorrect',
            'data-variant': 'incorrect',
            'data-density': -3,
            'onKeyDown': () => window.menuSlotEvidence.events.push('paper-key'),
          };
        },
        list: {
          'id': 'menu-slot-list',
          'ref': listRef,
          'aria-label': 'Slot commands',
          'title': 'list title',
          'className': 'slot-list-class',
          'style': { outlineOffset: 4 },
          'onKeyDown': () => window.menuSlotEvidence.events.push('list-key'),
        },
      }}
    >
      <MenuGroup label="Primary actions">
        <MenuItem>First command</MenuItem>
        <MenuItem>Second command</MenuItem>
      </MenuGroup>
      <MenuGroup label="Additional actions">
        <MenuItem>A longer command whose primary label may wrap inside the available menu width</MenuItem>
      </MenuGroup>
    </Menu>
  );
}

function Fixture() {
  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { style: { minHeight: '100vh', padding: 16 } } }}>
      <h1>Menu slot fixture</h1>
      <SlotMenu />
      {(['standard', 'grouped'] as const).map((layout) => (
        <Menu
          key={layout}
          trigger={<button type="button">{layout} token commands</button>}
          modal={false}
          variant="vibrant"
          layout={layout}
          slotProps={{
            trigger: { style: { [menuTokens.maxWidth]: '97px' } },
            root: {
              style: {
                [menuTokens.zIndex]: 1501,
                [menuTokens.padding]: '13px',
                [menuTokens.gap]: '9px',
                [menuTokens.containerShape]: '23px',
                [menuTokens.containerColor]: 'rgb(20, 40, 60)',
                [menuTokens.boxShadow]: 'none',
                [menuTokens.groupedFilter]: 'none',
              },
            },
            paper: { 'aria-label': `${layout} token commands`, 'className': 'menu-token-paper' },
          }}
        >
          <MenuGroup>
            <MenuItem>A command long enough to retain the normal menu width</MenuItem>
          </MenuGroup>
        </Menu>
      ))}
      <Menu
        trigger={<Button>Kept surface commands</Button>}
        keepMounted
        slots={{ backdrop: Surface }}
        slotProps={{
          backdrop: { 'data-testid': 'kept-surface-backdrop' },
          paper: { 'aria-label': 'Kept surface commands' },
        }}
      >
        <MenuItem>Kept command</MenuItem>
      </Menu>
      <Menu
        disabled
        trigger={<Button>Disabled slot commands</Button>}
        slotProps={{ trigger: { 'disabled': false, 'data-testid': 'disabled-menu-trigger' } }}
      >
        <MenuItem>Unavailable command</MenuItem>
      </Menu>
      <Menu
        trigger={<Button>Prevented slot commands</Button>}
        onOpenChange={(next, event) => {
          if (next) {
            window.menuSlotEvidence.events.push(`prevented-initial:${event.defaultPrevented}`);
            event.preventDefault();
          }
        }}
        slotProps={{ paper: { 'data-testid': 'prevented-menu-popup' } }}
      >
        <MenuItem>Prevented command</MenuItem>
      </Menu>
      <div style={{ position: 'fixed', right: 0, bottom: 0, width: 80, height: 80, overflow: 'hidden' }}>
        <Menu
          trigger={<button type="button">RTL edge commands</button>}
          slotProps={{ paper: { 'dir': 'rtl', 'data-testid': 'menu-edge-popup' } }}
        >
          <MenuItem>A long command near the viewport edge</MenuItem>
          <MenuItem>Another command</MenuItem>
        </Menu>
      </div>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Menu slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
