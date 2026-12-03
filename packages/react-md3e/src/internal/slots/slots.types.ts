import type { ComponentPropsWithRef, ElementType } from 'react';

/** Native/custom props for a slot whose content is owned by the component. */
export type SlotProps<Element extends ElementType> = Omit<
  ComponentPropsWithRef<Element>,
  'children' | 'dangerouslySetInnerHTML'
> &
  Readonly<Record<`data-${string}`, string | number | boolean | undefined>>;

/** MUI-style replacements; consumers must forward the default element's native props and ref. */
export type Slots<Elements extends { [Name in keyof Elements]: ElementType }> = {
  readonly [Name in keyof Elements]?: ElementType;
};

/** A component declares its semantic slot names and default elements once. */
export type SlotPropsValue<Props, OwnerState> = Props | ((ownerState: OwnerState) => Props);

export type SlotPropsMap<Elements extends { [Name in keyof Elements]: ElementType }, OwnerState = never> = {
  readonly [Name in keyof Elements]?: [OwnerState] extends [never]
    ? SlotProps<Elements[Name]>
    : SlotPropsValue<SlotProps<Elements[Name]>, OwnerState>;
};
