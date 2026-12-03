import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type AvatarSize = 'small' | 'medium' | 'large';
export type AvatarVariant = 'circular' | 'rounded' | 'square';

interface AvatarElements {
  readonly root: 'span';
  readonly img: 'img';
  readonly fallback: 'span';
}

/** Resolved configuration shared by all slot callbacks; image loading stays inside Base UI. */
export interface AvatarOwnerState {
  readonly src?: string | undefined;
  readonly srcSet?: string | undefined;
  readonly alt: string;
  readonly size: AvatarSize;
  readonly variant: AvatarVariant;
  readonly hasImage: boolean;
}

export type AvatarSlots = Slots<AvatarElements>;
/** Sources and image semantics remain owned by Avatar. */
export type AvatarImgSlotProps = Omit<SlotProps<'img'>, 'src' | 'srcSet' | 'alt'>;
export type AvatarFallbackSlotProps = SlotProps<'span'>;

export interface AvatarSlotProps {
  readonly root?: SlotPropsValue<SlotProps<'span'>, AvatarOwnerState>;
  readonly img?: SlotPropsValue<AvatarImgSlotProps, AvatarOwnerState>;
  readonly fallback?: SlotPropsValue<AvatarFallbackSlotProps, AvatarOwnerState>;
}

export interface AvatarProps {
  /** Fallback initials or icon. Without children, use the first Unicode code point of alt. */
  readonly children?: ReactNode;
  readonly src?: string | undefined;
  readonly srcSet?: string | undefined;
  /** Accessible name for the whole avatar; empty means decorative. */
  readonly alt?: string;
  readonly size?: AvatarSize;
  readonly variant?: AvatarVariant;
  /** Legacy native image props. slotProps.img takes precedence and composes handlers, styles and refs. */
  readonly imgProps?: AvatarImgSlotProps | undefined;
  /** Replacement parts must forward native props, children and ref to the actual element. */
  readonly slots?: AvatarSlots;
  /** Native props or configuration callbacks. Callbacks do not receive live image loading state. */
  readonly slotProps?: AvatarSlotProps;
}
