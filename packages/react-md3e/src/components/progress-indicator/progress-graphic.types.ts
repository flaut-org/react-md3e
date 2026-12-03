import type {
  ProgressIndicatorOwnerState,
  ProgressIndicatorSlotProps,
  ProgressIndicatorSlots,
} from './progress-indicator.types';

export interface ProgressGraphicProps {
  readonly ownerState: ProgressIndicatorOwnerState;
  readonly slots?: ProgressIndicatorSlots | undefined;
  readonly slotProps?: ProgressIndicatorSlotProps | undefined;
}
