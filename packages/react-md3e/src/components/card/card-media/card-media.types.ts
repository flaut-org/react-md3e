import type { SlotProps, SlotPropsValue, Slots } from '../../../internal/slots/slots.types';

interface CardMediaElements {
  readonly root: 'img';
}

export interface CardMediaOwnerState {
  readonly alt: string;
  readonly src: string | undefined;
  readonly srcSet: string | undefined;
}

export type CardMediaSlots = Slots<CardMediaElements>;
export interface CardMediaSlotProps {
  readonly root?: SlotPropsValue<Omit<SlotProps<'img'>, 'alt'>, CardMediaOwnerState>;
}

/** Image-only media. Empty alt explicitly marks a decorative image. */
export interface CardMediaProps {
  readonly alt: string;
  readonly src?: string | undefined;
  readonly srcSet?: string | undefined;
  readonly slots?: CardMediaSlots;
  readonly slotProps?: CardMediaSlotProps;
}
