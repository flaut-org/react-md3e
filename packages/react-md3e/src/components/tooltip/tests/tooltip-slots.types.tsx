import type { ComponentPropsWithRef } from 'react';
import { Tooltip } from '../tooltip.component';
import type { TooltipOwnerState, TooltipSlotProps, TooltipSlots } from '../tooltip.types';
import { Button } from '../../button/button.component';
import { tooltipClasses } from '../tooltip.classes';
import type { TooltipClassKey } from '../tooltip.classes';
import { tooltipTokens } from '../tooltip.tokens';
import type { TooltipTokenKey } from '../tooltip.tokens';

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: TooltipSlots = {
  root: ForwardingPart,
  popper: 'section',
  tooltip: 'aside',
  arrow: 'span',
  headline: 'h2',
  body: 'section',
  actions: 'footer',
};
export const slotProps: TooltipSlotProps = {
  trigger: { 'id': 'hint-trigger', 'aria-label': 'Hint', 'onFocus': (event) => event.currentTarget.focus() },
  root: (state: TooltipOwnerState) => ({ 'dir': 'rtl', 'data-open': state.open }),
  popper: { style: { zIndex: 2000 } },
  tooltip: (state) => ({ 'data-variant': state.variant, 'ref': (node) => node?.focus() }),
  arrow: { 'aria-hidden': true },
  headline: { id: 'heading' },
  body: { lang: 'en' },
  actions: { className: 'actions' },
};
export const hint = (
  <Tooltip title="Help" slots={slots} slotProps={slotProps}>
    <Button>Hint</Button>
  </Tooltip>
);
export const namedRich = (
  <Tooltip
    variant="rich"
    title="Details"
    slotProps={{ tooltip: (state) => ({ 'aria-label': 'Details', 'data-open': state.open }) }}
  >
    <Button>Details</Button>
  </Tooltip>
);

export const customizationClassKey: TooltipClassKey = 'trigger';
export const customizationTokenKey: TooltipTokenKey = 'richContainerColor';
export const customizedHint = (
  <Tooltip
    title="Inherited popup customization"
    slotProps={{
      root: { style: { [tooltipTokens.containerColor]: '#17324d', [tooltipTokens.fontSize]: '1rem' } },
      tooltip: (state) => ({
        className: tooltipClasses[state.variant],
        style: { [tooltipTokens.padding]: '8px 12px' },
      }),
      trigger: { className: tooltipClasses.trigger },
    }}
  >
    <Button>Hint</Button>
  </Tooltip>
);

// @ts-expect-error Class keys are the finite native/prop-state contract.
export const invalidCustomizationClassKey: TooltipClassKey = 'focused';
// @ts-expect-error Token keys expose only supported design controls.
export const invalidCustomizationTokenKey: TooltipTokenKey = 'arrowHeight';
// @ts-expect-error The public token map is readonly.
tooltipTokens.padding = '--consumer-padding';
// @ts-expect-error The public class map is readonly.
tooltipClasses.body = 'consumer-body';

export const nativeClass = (
  // @ts-expect-error Native className belongs to the popup slot.
  <Tooltip title="Help" className="hint">
    <button type="button">Hint</button>
  </Tooltip>
);
export const nativeEvent = (
  // @ts-expect-error Generic events belong to native slots.
  <Tooltip title="Help" onClick={() => {}}>
    <button type="button">Hint</button>
  </Tooltip>
);
export const nativeStyle = (
  // @ts-expect-error Native style belongs to the popup slot.
  <Tooltip title="Help" style={{ color: 'red' }}>
    <button type="button">Hint</button>
  </Tooltip>
);
export const nativeRef = (
  // @ts-expect-error Native ref belongs to the popup slot.
  <Tooltip title="Help" ref={() => {}}>
    <button type="button">Hint</button>
  </Tooltip>
);
export const nativeId = (
  // @ts-expect-error Native id belongs to the popup slot.
  <Tooltip title="Help" id="hint">
    <button type="button">Hint</button>
  </Tooltip>
);
export const legacyRawName = (
  // @ts-expect-error A rich accessible name belongs in slotProps.tooltip.
  <Tooltip variant="rich" title="Details" aria-label="Details">
    <button type="button">Hint</button>
  </Tooltip>
);
export const invalidPopupRole = (
  // @ts-expect-error The variant owns popup semantics.
  <Tooltip title="Help" slotProps={{ tooltip: { role: 'dialog' } }}>
    <button type="button">Hint</button>
  </Tooltip>
);
export const invalidTransition = (
  // @ts-expect-error A CSS-owned transition has no independent MUI lifecycle component.
  <Tooltip title="Help" slots={{ transition: 'div' }}>
    <button type="button">Hint</button>
  </Tooltip>
);
export const invalidTriggerReplacement = (
  // @ts-expect-error The child already supplies the trigger replacement.
  <Tooltip title="Help" slots={{ trigger: 'button' }}>
    <button type="button">Hint</button>
  </Tooltip>
);
export const invalidNestedChildren = (
  // @ts-expect-error Content is owned by title/headline/actions.
  <Tooltip title="Help" slotProps={{ body: { children: 'Wrong content' } }}>
    <button type="button">Hint</button>
  </Tooltip>
);
