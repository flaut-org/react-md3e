import type { ComponentPropsWithRef, CSSProperties, ElementType } from 'react';
import type { ComponentStyle } from '../../styles/component-style.types';

type NativeSlotProps<Element extends ElementType> = Omit<
  ComponentPropsWithRef<Element>,
  'children' | 'dangerouslySetInnerHTML'
>;

/** Native/custom props for a slot whose content is owned by the component. */
export type SlotProps<Element extends ElementType> = {
  [Key in keyof NativeSlotProps<Element>]: Key extends 'style'
    ? NonNullable<NativeSlotProps<Element>[Key]> extends CSSProperties
      ? NativeSlotProps<Element>[Key] | ComponentStyle
      : NativeSlotProps<Element>[Key]
    : NativeSlotProps<Element>[Key];
} & Readonly<Record<`data-${string}`, string | number | boolean | undefined>>;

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
