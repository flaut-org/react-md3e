import { createRoot } from 'react-dom/client';
import type { ComponentPropsWithRef } from 'react';
import { ThemeProvider } from '../../../theme/theme-provider/theme-provider.component';
import { Button } from '../../button/button.component';
import { Surface } from '../../surface/surface.component';
import { Tooltip } from '../tooltip.component';

interface TooltipSlotEvidence {
  readonly events: string[];
  readonly nodes: Record<string, HTMLElement | null>;
  readonly states: string[];
  vetoClose: boolean;
}

declare global {
  interface Window {
    tooltipSlotEvidence: TooltipSlotEvidence;
  }
}

window.tooltipSlotEvidence = { events: [], nodes: {}, states: [], vetoClose: false };

function recordRef(name: string) {
  return (node: HTMLElement | null) => {
    window.tooltipSlotEvidence.nodes[name] = node;

    return () => {
      window.tooltipSlotEvidence.nodes[name] = null;
    };
  };
}

const originalTriggerRef = recordRef('originalTrigger');
const triggerRef = recordRef('trigger');
const rootRef = recordRef('root');
const popperRef = recordRef('popper');
const tooltipRef = recordRef('tooltip');
const arrowRef = recordRef('arrow');
const bodyRef = recordRef('body');
const richTooltipRef = recordRef('richTooltip');
const headlineRef = recordRef('headline');
const actionsRef = recordRef('actions');

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-tooltip-part="" />;
}

function Fixture() {
  return (
    <ThemeProvider
      slotProps={{ root: { 'style': { padding: 24, minHeight: '100vh' }, 'data-testid': 'tooltip-theme' } }}
    >
      <h1>Tooltip slots</h1>
      <p id="original-description">Original description.</p>
      <p id="slot-description">Slot description.</p>
      <Tooltip
        title={
          <>
            Plain <strong>slotted hint</strong>
          </>
        }
        placement="bottom"
        enterDelay={0}
        leaveDelay={0}
        arrow
        slots={{
          root: ForwardingPart,
          popper: ForwardingPart,
          tooltip: ForwardingPart,
          arrow: ForwardingPart,
          body: ForwardingPart,
        }}
        slotProps={{
          trigger: {
            'ref': triggerRef,
            'id': 'tooltip-slot-trigger',
            'aria-describedby': 'slot-description',
            'onFocus': () => window.tooltipSlotEvidence.events.push('slot-focus'),
            'onClick': () => window.tooltipSlotEvidence.events.push('slot-click'),
          },
          root: { 'ref': rootRef, 'className': 'slot-root-class', 'data-testid': 'tooltip-slot-root' },
          popper: {
            'ref': popperRef,
            'className': 'slot-popper-class',
            'data-testid': 'tooltip-slot-popper',
            'data-variant': 'wrong',
          },
          tooltip: (state) => {
            window.tooltipSlotEvidence.states.push(
              `${state.variant}:${state.open}:${state.placement}:${state.offset}:${state.enterDelay}`,
            );

            return {
              'ref': tooltipRef,
              'id': 'tooltip-slot-popup',
              'className': 'slot-tooltip-class',
              'style': { outlineOffset: 3 },
              'data-testid': 'tooltip-slot-tooltip',
              'data-owner-open': state.open,
              'data-variant': 'wrong',
            };
          },
          arrow: { 'ref': arrowRef, 'data-testid': 'tooltip-slot-arrow', 'aria-hidden': false },
          body: { 'ref': bodyRef, 'className': 'slot-body-class', 'data-testid': 'tooltip-slot-body' },
        }}
        onOpenChange={(next) => !(!next && window.tooltipSlotEvidence.vetoClose)}
      >
        <Button
          slotProps={{
            root: (state) => ({
              'ref': originalTriggerRef,
              'aria-describedby': 'original-description',
              'data-original-variant': state.variant,
              'onFocus': () => window.tooltipSlotEvidence.events.push('original-focus'),
              'onClick': () => window.tooltipSlotEvidence.events.push('original-click'),
            }),
          }}
        >
          Plain slot trigger
        </Button>
      </Tooltip>
      <Tooltip
        variant="rich"
        title="Choose a relevant action in the rich slotted tooltip."
        headline="Rich slot heading"
        actions={
          <Button
            variant="text"
            slotProps={{ root: { onClick: () => window.tooltipSlotEvidence.events.push('action') } }}
          >
            Review details
          </Button>
        }
        placement="bottom-start"
        enterDelay={0}
        leaveDelay={0}
        arrow
        slots={{
          root: 'section',
          popper: 'aside',
          tooltip: ForwardingPart,
          arrow: 'span',
          headline: 'h2',
          body: 'section',
          actions: 'footer',
        }}
        slotProps={{
          trigger: { id: 'rich-slot-trigger' },
          tooltip: { 'ref': richTooltipRef, 'id': 'rich-slot-popup', 'data-testid': 'rich-slot-tooltip' },
          headline: {
            'ref': headlineRef,
            'id': 'custom-rich-headline',
            'data-testid': 'rich-slot-headline',
            'style': { margin: '0 0 4px' },
          },
          body: { 'data-testid': 'rich-slot-body' },
          actions: { 'ref': actionsRef, 'data-testid': 'rich-slot-actions' },
        }}
      >
        <Button>Rich slot trigger</Button>
      </Tooltip>
      <Button>After rich tooltip</Button>
      <Tooltip
        variant="rich"
        persistent
        title="Named persistent details"
        slotProps={{ tooltip: { 'aria-label': 'Persistent details' } }}
      >
        <Button>Persistent slot trigger</Button>
      </Tooltip>
      <Tooltip title="Disabled description" disabled>
        <Button slotProps={{ root: { 'aria-describedby': 'original-description' } }}>Disabled slot trigger</Button>
      </Tooltip>
      <Tooltip title={null} open>
        <button type="button">Empty slot trigger</button>
      </Tooltip>
      <Tooltip title={0} enterDelay={0}>
        <Button slotProps={{ root: { 'aria-describedby': 'original-description' } }}>Zero slot trigger</Button>
      </Tooltip>
      <Tooltip title="Default anatomy" enterDelay={0}>
        <button type="button">Default slot trigger</button>
      </Tooltip>
      <Tooltip
        variant="rich"
        headline="Registered rich heading"
        title={<a href="#registered-details">Registered details</a>}
        actions={<button type="button">Registered action</button>}
        arrow
        enterDelay={0}
        slots={{
          root: Surface,
          popper: Surface,
          tooltip: Surface,
          arrow: Surface,
          headline: Surface,
          body: Surface,
          actions: Surface,
        }}
        slotProps={{
          root: { 'className': 'registered-root', 'data-testid': 'registered-root' },
          popper: { 'className': 'registered-popper', 'data-testid': 'registered-popper' },
          tooltip: { 'className': 'registered-tooltip', 'data-testid': 'registered-tooltip' },
          arrow: { 'className': 'registered-arrow', 'data-testid': 'registered-arrow' },
          headline: { 'className': 'registered-headline', 'data-testid': 'registered-headline' },
          body: { 'className': 'registered-body', 'data-testid': 'registered-body' },
          actions: { 'className': 'registered-actions', 'data-testid': 'registered-actions' },
          trigger: { className: 'registered-trigger' },
        }}
      >
        <Button slotProps={{ root: { className: 'original-registered-trigger' } }}>Registered slot trigger</Button>
      </Tooltip>
      <Tooltip title="Noninteractive hint" disableInteractive enterDelay={0}>
        <button type="button">Noninteractive slot trigger</button>
      </Tooltip>
    </ThemeProvider>
  );
}

const host = document.getElementById('root');

if (!host) {
  throw new Error('Tooltip slots fixture requires its root element.');
}

createRoot(host).render(<Fixture />);
