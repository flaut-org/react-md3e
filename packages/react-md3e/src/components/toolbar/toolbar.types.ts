import type { ReactElement, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type ToolbarColor = 'standard' | 'vibrant';
export type ToolbarOrientation = 'horizontal' | 'vertical';
export type ToolbarPosition = 'static' | 'sticky' | 'fixed' | 'absolute';
export type ToolbarPlacement = 'top' | 'bottom' | 'start' | 'end';
export type ToolbarScrollBehavior = 'none' | 'hide' | 'collapse';
export type ToolbarScrollTarget = HTMLElement | Window | (() => HTMLElement | Window | null);

export interface ToolbarOwnerState {
  readonly variant: 'docked' | 'floating';
  readonly color: ToolbarColor;
  readonly orientation: ToolbarOrientation;
  readonly position: ToolbarPosition;
  readonly placement: ToolbarPlacement;
  readonly align: 'start' | 'center' | 'end' | 'space-between' | 'responsive';
  readonly fullWidth: boolean;
  readonly shape: 'square' | 'rounded';
  readonly dense: boolean;
  readonly elevation: 0 | 1 | 2 | 3;
  readonly fabPosition: 'start' | 'end';
  /** Current parent configuration; uncontrolled client scroll changes do not rerender server-owned slots. */
  readonly expanded: boolean;
  readonly keyboardNavigation: boolean;
  readonly loopFocus: boolean;
  readonly scrollBehavior: ToolbarScrollBehavior;
  readonly scrollThreshold: number;
  readonly hasFab: boolean;
  readonly hasPrimary: boolean;
}

interface ToolbarSlotElements {
  readonly root: 'div';
  readonly controls: 'div';
  readonly surface: 'div';
  readonly leading: 'div';
  readonly middle: 'div';
  readonly primaryAction: 'div';
  readonly trailing: 'div';
  readonly fab: 'div';
}

export type ToolbarSlots = Slots<ToolbarSlotElements>;
export type ToolbarRootSlotProps = Omit<SlotProps<'div'>, 'role' | 'aria-orientation'> &
  (
    | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
    | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string }
  );
export type ToolbarControlsSlotProps = Omit<
  SlotProps<'div'>,
  'role' | 'aria-orientation' | 'aria-label' | 'aria-labelledby' | 'tabIndex'
>;
export type ToolbarSlotProps = Omit<SlotPropsMap<ToolbarSlotElements, ToolbarOwnerState>, 'root' | 'controls'> & {
  readonly root: SlotPropsValue<ToolbarRootSlotProps, ToolbarOwnerState>;
  readonly controls?: SlotPropsValue<ToolbarControlsSlotProps, ToolbarOwnerState>;
};

interface ToolbarCommonProps {
  readonly children?: ReactNode;
  readonly slots?: ToolbarSlots;
  readonly slotProps: ToolbarSlotProps;
  readonly color?: ToolbarColor;
  readonly position?: ToolbarPosition;
  readonly placement?: ToolbarPlacement;
  /** Leading, middle (children), and trailing content are independent composition regions. */
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly primaryAction?: ReactNode;
  readonly align?: 'start' | 'center' | 'end' | 'space-between' | 'responsive';
  /** False renders a passive named group with ordinary native tab order. */
  readonly keyboardNavigation?: boolean;
  readonly loopFocus?: boolean;
  /** Defaults to the nearest scrolling ancestor, then the document window. */
  readonly scrollTarget?: ToolbarScrollTarget;
  /** Accumulated directional scroll in CSS pixels; AndroidX default is 40. */
  readonly scrollThreshold?: number;
}

export interface DockedToolbarProps extends ToolbarCommonProps {
  readonly variant?: 'docked';
  readonly orientation?: 'horizontal';
  readonly fullWidth?: boolean;
  readonly shape?: 'square' | 'rounded';
  /** Keeps 48px targets while reducing the container's vertical padding. */
  readonly dense?: boolean;
  readonly scrollBehavior?: 'none' | 'hide';
  readonly fab?: never;
  readonly fabPosition?: never;
  readonly expanded?: never;
  readonly defaultExpanded?: never;
  readonly onExpandedChange?: never;
  readonly elevation?: never;
}

export interface FloatingToolbarProps extends ToolbarCommonProps {
  readonly variant: 'floating';
  readonly orientation?: ToolbarOrientation;
  readonly fab?: ReactNode;
  /** Logical start/end: left/right horizontally, top/bottom vertically. */
  readonly fabPosition?: 'start' | 'end';
  readonly expanded?: boolean;
  readonly defaultExpanded?: boolean;
  /** Return false to cancel a scroll/focus expansion request. */
  readonly onExpandedChange?: (expanded: boolean, event: Event) => void | boolean;
  readonly scrollBehavior?: ToolbarScrollBehavior;
  readonly elevation?: 0 | 1 | 2 | 3;
  readonly fullWidth?: never;
  readonly shape?: never;
  readonly dense?: never;
}

export type ToolbarProps = DockedToolbarProps | FloatingToolbarProps;

export interface ToolbarOverflowAction {
  readonly id: string;
  /** Exactly one accessible representation is exposed at a time. */
  readonly control: ReactNode;
  /** Author the MenuItem/checkbox/radio item explicitly; no child-prop introspection. */
  readonly menuItem: ReactElement;
  readonly overflow?: 'auto' | 'always' | 'never';
  /** Higher priorities remain in the toolbar longer; ties preserve declaration order. */
  readonly priority?: number;
}

export interface ToolbarOverflowOwnerState {
  readonly actions: readonly ToolbarOverflowAction[];
  readonly label: string;
  readonly orientation: ToolbarOrientation;
  readonly expanded: boolean;
  readonly open: boolean;
  readonly overflowedActionIds: readonly string[];
  readonly overflowCount: number;
  readonly hasCustomIcon: boolean;
}

export interface ToolbarOverflowActionOwnerState extends ToolbarOverflowOwnerState {
  readonly action: ToolbarOverflowAction;
  readonly actionIndex: number;
  readonly overflowed: boolean;
}

interface ToolbarOverflowSlotElements {
  readonly root: 'div';
  readonly action: 'div';
  readonly triggerContainer: 'div';
  readonly trigger: 'button';
  readonly icon: 'svg';
  readonly menuItemContainer: 'div';
  readonly portal: 'div';
  readonly backdrop: 'div';
  readonly positioner: 'div';
  readonly paper: 'div';
  readonly list: 'div';
}

export type ToolbarOverflowSlots = Slots<ToolbarOverflowSlotElements>;
export type ToolbarOverflowSlotProps = Omit<
  SlotPropsMap<ToolbarOverflowSlotElements, ToolbarOverflowOwnerState>,
  'action' | 'menuItemContainer'
> & {
  readonly action?: SlotPropsValue<SlotProps<'div'>, ToolbarOverflowActionOwnerState>;
  readonly menuItemContainer?: SlotPropsValue<SlotProps<'div'>, ToolbarOverflowActionOwnerState>;
};

export interface ToolbarOverflowProps {
  readonly actions: readonly ToolbarOverflowAction[];
  readonly label: string;
  readonly icon?: ReactNode;
  readonly slots?: ToolbarOverflowSlots;
  readonly slotProps?: ToolbarOverflowSlotProps;
}
