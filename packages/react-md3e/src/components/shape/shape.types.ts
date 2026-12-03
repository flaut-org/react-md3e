import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { shapeVariants } from '../../tokens/shape-variants';
import type { SurfaceColor } from '../../styles/surface-colors';

export type ShapeVariant = (typeof shapeVariants)[number];
export type ShapeColor = SurfaceColor;
export type ShapeSize = 'small' | 'medium' | 'large';

interface ShapeElements {
  readonly root: 'div';
}

export interface ShapeOwnerState {
  readonly variant: ShapeVariant;
  readonly morph: boolean;
  readonly size: ShapeSize;
  readonly color: ShapeColor;
}

export type ShapeSlots = Slots<ShapeElements>;
export type ShapeSlotProps = SlotPropsMap<ShapeElements, ShapeOwnerState>;

export interface ShapeProps {
  readonly variant?: ShapeVariant;
  /** Morph variant changes with compiled CSS. False uses the exact static SVG mask. */
  readonly morph?: boolean;
  readonly size?: ShapeSize;
  readonly color?: ShapeColor;
  readonly children?: ReactNode;
  /** Replacement wrapper forwarding native props, children and ref. */
  readonly slots?: ShapeSlots;
  /** Native wrapper props, including illustration naming; callbacks receive resolved own props. */
  readonly slotProps?: ShapeSlotProps;
}
