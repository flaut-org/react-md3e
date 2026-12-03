import { mergeProps } from '@base-ui/react/merge-props';
import type { ComponentPropsWithRef, ElementType } from 'react';
import type { SlotProps } from './slots.types';

/** Merge classes/styles and compose handlers without adding a client boundary. Refs are replaced. */
export function mergeSlotProps<Element extends ElementType>(
  defaults: SlotProps<Element> | ComponentPropsWithRef<Element>,
  overrides?: SlotProps<Element> | ComponentPropsWithRef<Element>,
): SlotProps<Element> {
  return mergeProps<Element>(
    defaults as ComponentPropsWithRef<Element>,
    overrides as ComponentPropsWithRef<Element> | undefined,
  );
}
