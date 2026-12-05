import { createRoot } from 'react-dom/client';
import type { ComponentPropsWithRef } from 'react';
import { Button } from '../../button/button.component';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { Popover } from '../popover.component';
import { popoverTokens } from '../popover.tokens';

interface PopoverSlotEvidence {
  readonly events: string[];
  readonly nodes: Record<string, HTMLElement | null>;
  readonly states: string[];
  vetoClose: boolean;
}

declare global {
  interface Window {
    popoverSlotEvidence: PopoverSlotEvidence;
  }
}

window.popoverSlotEvidence = { events: [], nodes: {}, states: [], vetoClose: false };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.popoverSlotEvidence.nodes[name] = node;

    return () => {
      window.popoverSlotEvidence.nodes[name] = null;
    };
  };
}

const originalTriggerRef = recordRef('originalTrigger');
const triggerRef = recordRef('trigger');
const rootRef = recordRef('root');
const backdropRef = recordRef('backdrop');
const positionerRef = recordRef('positioner');
const paperRef = recordRef('paper');

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-popover-part="" />;
}

function ForwardingButton(props: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" data-custom-popover-dismiss="" />;
}

function Fixture() {
  return (
    <ThemeProvider slotProps={{ root: { style: { padding: 24, minHeight: '100vh' } } }}>
      <h1>Popover slots</h1>
      <Popover
        matchAnchorWidth
        disablePadding
        trigger={
          <Button
            slotProps={{
              root: {
                'ref': originalTriggerRef,
                'onClick': () => window.popoverSlotEvidence.events.push('original-trigger'),
                'data-original-trigger': '',
              },
            }}
          >
            Custom slot options
          </Button>
        }
        slots={{ root: ForwardingPart, backdrop: ForwardingPart, positioner: ForwardingPart, paper: ForwardingPart }}
        slotProps={{
          trigger: {
            ref: triggerRef,
            id: 'popover-slot-trigger',
            onClick: () => window.popoverSlotEvidence.events.push('slot-trigger'),
          },
          root: {
            'ref': rootRef,
            'className': 'slot-root-class',
            'data-testid': 'popover-slot-root',
            'style': {
              [popoverTokens.width]: '340px',
              [popoverTokens.padding]: '22px',
              [popoverTokens.borderRadius]: '13px',
              [popoverTokens.fontSize]: '19px',
              [popoverTokens.backdropColor]: 'rgb(12 24 36 / 10%)',
            },
          },
          backdrop: {
            'ref': backdropRef,
            'className': 'slot-backdrop-class',
            'data-testid': 'popover-slot-backdrop',
            'aria-hidden': false,
          },
          positioner: {
            'ref': positionerRef,
            'className': 'slot-positioner-class',
            'data-testid': 'popover-slot-positioner',
          },
          paper: (state) => {
            window.popoverSlotEvidence.states.push(`${state.open}:${state.placement}:${state.offset}:${state.modal}`);

            return {
              'aria-label': 'Slotted options',
              'ref': paperRef,
              'id': 'popover-slot-paper',
              'className': 'slot-paper-class',
              'style': { outlineOffset: 3 },
              'data-owner-open': state.open,
              'data-match-anchor-width': 'incorrect',
              'onKeyDown': () => window.popoverSlotEvidence.events.push('paper-key'),
            };
          },
        }}
        onClose={(_event, reason) => {
          window.popoverSlotEvidence.events.push(`close:${reason}`);

          return !window.popoverSlotEvidence.vetoClose;
        }}
      >
        <label>
          Note
          <input aria-label="Option note" />
        </label>
      </Popover>
      <Popover
        modal
        trigger={<Button>Modal slot options</Button>}
        slots={{ dismiss: ForwardingButton }}
        slotProps={{
          paper: {
            'aria-label': 'Modal slotted options',
            'style': { [popoverTokens.dismissMinHeight]: '52px', [popoverTokens.dismissPadding]: '14px 24px' },
          },
          dismiss: {
            'data-testid': 'popover-slot-dismiss',
            'aria-label': 'Dismiss modal options',
            'className': 'slot-dismiss-class',
          },
        }}
      >
        <input aria-label="Modal note" />
      </Popover>
      <Popover
        trigger={<Button>Default slot options</Button>}
        slotProps={{ paper: { 'aria-label': 'Default options' } }}
      >
        <input aria-label="Default note" />
      </Popover>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Popover slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
