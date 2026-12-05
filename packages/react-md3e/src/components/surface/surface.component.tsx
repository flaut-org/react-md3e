import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { surfaceRoot } from './surface.styles';
import { surfaceClasses } from './surface.classes';
import { surfaceColorClassKeys, surfaceShapeClassKeys } from './surface.constants';
import type { SurfaceElement, SurfaceOwnerState, SurfaceProps } from './surface.types';

/** A CSS-only surface. No client boundary, context or theme calculations are needed. */
export function Surface<C extends SurfaceElement = 'div'>({
  component,
  shape = 'medium',
  color = 'surface',
  elevation = 0,
  variant = 'filled',
  clip = false,
  children,
  slots,
  slotProps,
}: SurfaceProps<C>) {
  const ownerState: SurfaceOwnerState = { component: component ?? 'div', shape, color, elevation, variant, clip };
  const rootProps = mergeSlotProps<SurfaceElement>(
    {
      className: [
        surfaceRoot,
        surfaceClasses.root,
        surfaceClasses[surfaceShapeClassKeys[shape]],
        surfaceClasses[surfaceColorClassKeys[color]],
        surfaceClasses[`elevation${elevation}`],
        surfaceClasses[variant],
        clip && surfaceClasses.clip,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(
    slots?.root ?? component ?? 'div',
    {
      ...rootProps,
      'data-md3-surface': '',
      'data-shape': shape,
      'data-color': color,
      'data-elevation': elevation,
      'data-surface-variant': variant,
      'data-clip': clip,
    },
    children,
  );
}

registerSlotComponent(Surface, 'root');
