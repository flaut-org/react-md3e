import type { ComponentPropsWithRef, ElementType } from 'react';

/** Native/custom props for a slot whose content is owned by the component. */
export type SlotProps<Element extends ElementType> = Omit<
  ComponentPropsWithRef<Element>,
  'children' | 'dangerouslySetInnerHTML'
> &
  Readonly<Record<`data-${string}`, string | number | boolean | undefined>>;

/** Replacements must accept and forward the default element's props, children and ref. */
export type Slots<Elements extends { [Name in keyof Elements]: ElementType }> = {
  readonly [Name in keyof Elements]?: ElementType<ComponentPropsWithRef<Elements[Name]>>;
};

/** A component declares its semantic slot names and default elements once. */
export type SlotPropsMap<Elements extends { [Name in keyof Elements]: ElementType }> = {
  readonly [Name in keyof Elements]?: SlotProps<Elements[Name]>;
};
