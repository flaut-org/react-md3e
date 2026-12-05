import type { ElementType } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { typographyRoot } from './typography.styles';
import { typographyAlignState, typographyClasses, typographyColorState } from './typography.classes';
import type { TypographyOwnerState, TypographyProps } from './typography.types';

/** Semantic HTML and compiled type tokens; no hooks, context or client boundary. */
export function Typography<C extends ElementType = 'span'>({
  component,
  variant = 'bodyLarge',
  emphasized = false,
  color = 'inherit',
  align = 'inherit',
  noWrap = false,
  children,
  slots,
  slotProps,
}: TypographyProps<C>) {
  const ownerState: TypographyOwnerState = {
    component: component ?? 'span',
    variant,
    emphasized,
    color,
    align,
    noWrap,
  };
  const rootProps = mergeSlotProps<ElementType>(
    {
      className: [
        typographyRoot,
        typographyClasses.root,
        typographyClasses[variant],
        typographyColorState[color],
        typographyAlignState[align],
        emphasized && typographyClasses.emphasized,
        noWrap && typographyClasses.noWrap,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(
    slots?.root ?? component ?? 'span',
    {
      ...rootProps,
      'data-md3-typography': '',
      'data-variant': variant,
      'data-emphasized': emphasized,
      'data-color': color,
      'data-align': align,
      'data-no-wrap': noWrap,
    },
    children,
  );
}

registerSlotComponent(Typography, 'root');
