import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { shapeClasses } from './shape.classes';
import { shapeColorClassKeys, shapeSizeClassKeys, shapeVariantClassKeys } from './shape.constants';
import { shapeRoot } from './shape.styles';
import type { ShapeOwnerState, ShapeProps } from './shape.types';

/** Build-time expressive contours; CSS handles morphing without a client boundary. */
export function Shape({
  variant = 'cookie9Sided',
  morph = true,
  size = 'medium',
  color = 'primaryContainer',
  children,
  slots,
  slotProps,
}: ShapeProps) {
  const ownerState: ShapeOwnerState = { variant, morph, size, color };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        shapeRoot,
        shapeClasses.root,
        shapeClasses[shapeVariantClassKeys[variant]],
        shapeClasses[shapeSizeClassKeys[size]],
        shapeClasses[shapeColorClassKeys[color]],
        morph ? shapeClasses.morphEnabled : shapeClasses.morphDisabled,
      ].join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const named = Boolean(rootProps['aria-label']?.trim() || rootProps['aria-labelledby']?.trim());

  return createSlotElement(
    slots?.root ?? 'div',
    {
      ...rootProps,
      'data-md3-shape': '',
      'data-variant': variant,
      'data-morph': morph,
      'data-size': size,
      'data-color': color,
      'role': named ? 'img' : undefined,
      'aria-hidden': rootProps['aria-hidden'] ?? (!named || undefined),
    },
    children,
  );
}

registerSlotComponent(Shape, 'root');
