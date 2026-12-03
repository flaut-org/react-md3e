import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { ShapeRole } from '../../theme/theme.types';
import type { SurfaceColor as SurfaceColorRole } from '../../styles/surface-colors';
import type { ElevationLevel } from '../../styles/elevation';

export type SurfaceElement = 'div' | 'span' | 'article' | 'section' | 'aside' | 'figure' | 'header' | 'footer' | 'main';
export type SurfaceShape = ShapeRole | 'none';
export type SurfaceColor = SurfaceColorRole;
export type SurfaceElevation = ElevationLevel;
export type SurfaceVariant = 'filled' | 'outlined';

interface SurfaceElements<C extends SurfaceElement> {
  readonly root: C;
}

export interface SurfaceOwnerState {
  readonly component: SurfaceElement;
  readonly shape: SurfaceShape;
  readonly color: SurfaceColor;
  readonly elevation: SurfaceElevation;
  readonly variant: SurfaceVariant;
  readonly clip: boolean;
}

export type SurfaceSlots<C extends SurfaceElement = 'div'> = Slots<SurfaceElements<C>>;
export type SurfaceSlotProps<C extends SurfaceElement = 'div'> = SlotPropsMap<SurfaceElements<C>, SurfaceOwnerState>;

export interface SurfaceProps<C extends SurfaceElement = 'div'> {
  readonly component?: C | undefined;
  readonly shape?: SurfaceShape;
  readonly color?: SurfaceColor;
  readonly elevation?: SurfaceElevation;
  readonly variant?: SurfaceVariant;
  /** Clip content to the themed corners. Disabled by default to preserve outside focus rings. */
  readonly clip?: boolean;
  readonly children?: ReactNode;
  /** Replacement root forwarding native props, children and ref. Takes precedence over component. */
  readonly slots?: SurfaceSlots<C>;
  /** Native attributes, className, style, events and ref for the root; callbacks receive resolved props. */
  readonly slotProps?: SurfaceSlotProps<C>;
}
