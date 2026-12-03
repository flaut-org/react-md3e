import type { ReactElement, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type TooltipPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';
export type TooltipVariant = 'plain' | 'rich';

interface CommonTooltipProps {
  /** Rendered by React without string conversion. Empty content disables the tooltip; zero is visible. */
  readonly title: ReactNode;
  /** One element forwarding its received props and ref. Give the trigger its own accessible name. */
  readonly children: ReactElement;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: Event) => void | boolean;
  readonly placement?: TooltipPlacement;
  readonly enterDelay?: number;
  readonly leaveDelay?: number;
  readonly enterTouchDelay?: number;
  readonly leaveTouchDelay?: number;
  readonly disableTouchListener?: boolean;
  /** Optional 16 × 8 Material caret; absent by default. */
  readonly arrow?: boolean;
  /** Anchor gap, in CSS pixels. Defaults to the Material bounded-anchor gap of 4. */
  readonly offset?: number;
  readonly disabled?: boolean;
  readonly container?: HTMLElement | null | (() => HTMLElement | null);
  /** Portal, positioned wrapper, popup, caret and Material content wrappers. */
  readonly slots?: TooltipSlots;
}

interface TooltipElements {
  readonly root: 'div';
  readonly popper: 'div';
  readonly tooltip: 'div';
  readonly arrow: 'div';
  readonly headline: 'div';
  readonly body: 'div';
  readonly actions: 'div';
}

interface TooltipPropElements extends TooltipElements {
  readonly trigger: 'button';
}

/** The child element is the trigger replacement API. The transition remains CSS-owned. */
export type TooltipSlots = Slots<TooltipElements>;

/** Current accepted state and resolved own defaults; primitive lifecycle details stay private. */
export type TooltipOwnerState = Omit<
  CommonTooltipProps,
  | 'slots'
  | 'open'
  | 'disabled'
  | 'placement'
  | 'enterDelay'
  | 'leaveDelay'
  | 'enterTouchDelay'
  | 'leaveTouchDelay'
  | 'disableTouchListener'
  | 'arrow'
  | 'offset'
> & {
  readonly variant: TooltipVariant;
  readonly headline?: ReactNode;
  readonly actions?: ReactNode;
  readonly open: boolean;
  readonly disabled: boolean;
  readonly persistent: boolean;
  readonly placement: TooltipPlacement;
  readonly enterDelay: number;
  readonly leaveDelay: number;
  readonly enterTouchDelay: number;
  readonly leaveTouchDelay: number;
  readonly disableTouchListener: boolean;
  readonly disableInteractive: boolean;
  readonly disableHoverablePopup: boolean;
  readonly arrow: boolean;
  readonly offset: number;
};

/** The plain/rich variant owns popup semantics. Raw accessible naming attributes belong here. */
export type TooltipTooltipSlotProps = Omit<SlotProps<'div'>, 'role' | 'aria-modal'>;

export type TooltipSlotProps = Omit<SlotPropsMap<TooltipPropElements, TooltipOwnerState>, 'tooltip'> & {
  readonly tooltip?: SlotPropsValue<TooltipTooltipSlotProps, TooltipOwnerState>;
};

interface PlainTooltipProps {
  readonly variant?: 'plain';
  /** Opts out of hoverable content (WCAG 1.4.13); use only when the information is also available elsewhere. */
  readonly disableInteractive?: boolean;
  /** Existing alias for disableInteractive. The latter takes precedence when supplied. */
  readonly disableHoverablePopup?: boolean;
  readonly headline?: never;
  readonly actions?: never;
  readonly persistent?: never;
  readonly slotProps?: TooltipSlotProps;
}

type AccessibleName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };
type NamedTooltipSlotProps = Omit<TooltipSlotProps, 'tooltip'> & {
  readonly tooltip: SlotPropsValue<TooltipTooltipSlotProps & AccessibleName, TooltipOwnerState>;
};
type RichTooltipName =
  | { readonly headline: ReactNode; readonly slotProps?: TooltipSlotProps }
  | { readonly headline?: ReactNode; readonly slotProps: NamedTooltipSlotProps };

type RichTooltipProps = RichTooltipName & {
  readonly variant: 'rich';
  /** Up to two brief text buttons, or a relevant link. Use variant="text" on Button. */
  readonly actions?: ReactNode;
  /** Opens on click/tap rather than hover/focus; stays open until dismissed. */
  readonly persistent?: boolean;
  readonly disableInteractive?: false;
  readonly disableHoverablePopup?: false;
};

export type TooltipProps = CommonTooltipProps & (PlainTooltipProps | RichTooltipProps);
