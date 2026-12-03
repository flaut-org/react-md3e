import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type AppBarVariant = 'search' | 'small' | 'mediumFlexible' | 'largeFlexible';
export type AppBarPosition = 'fixed' | 'absolute' | 'sticky' | 'static' | 'relative';
export type AppBarTitleAlign = 'start' | 'center';
export type AppBarScrollBehavior = 'none' | 'pinned' | 'enterAlways' | 'exitUntilCollapsed';
export type AppBarScrollTarget = HTMLElement | Window | (() => HTMLElement | Window | null);

interface AppBarElements {
  readonly root: 'header';
  readonly navigationIcon: 'div';
  readonly actions: 'div';
  readonly title: 'div';
  readonly subtitle: 'div';
}

export type AppBarSlots = Slots<AppBarElements>;

/** Configuration state; automatic scroll progress stays in the private DOM controller. */
export interface AppBarOwnerState extends Omit<AppBarProps, 'slots' | 'slotProps'> {
  readonly variant: AppBarVariant;
  readonly position: AppBarPosition;
  readonly titleAlign: AppBarTitleAlign;
  readonly scrollBehavior: AppBarScrollBehavior;
  readonly hasSubtitle: boolean;
}

export type AppBarSlotProps = SlotPropsMap<AppBarElements, AppBarOwnerState>;

export interface AppBarProps {
  readonly title?: ReactNode;
  readonly subtitle?: ReactNode;
  readonly navigationIcon?: ReactNode;
  readonly actions?: ReactNode;
  readonly variant?: AppBarVariant;
  readonly position?: AppBarPosition;
  readonly titleAlign?: AppBarTitleAlign;
  /** Custom title content, or a Search composition for variant="search". */
  readonly children?: ReactNode;
  /** Opt-in Material scroll behavior; none preserves the static server layout. */
  readonly scrollBehavior?: AppBarScrollBehavior;
  /** Defaults to the nearest scrolling ancestor, or the window. Resolvers run after hydration. */
  readonly scrollTarget?: AppBarScrollTarget;
  /** Overrides the automatically derived MD3 surface/elevation state. */
  readonly scrolled?: boolean | undefined;
  readonly slots?: AppBarSlots;
  readonly slotProps?: AppBarSlotProps;
}
